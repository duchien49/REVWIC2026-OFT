import test from 'node:test'
import assert from 'node:assert/strict'
import { Lab } from '../../src/services/lab'
import { Repository } from '../../src/repositories/repository'
import { handle } from '../../src/api/controller'
import { historyQuery } from '../../src/schemas/input'

const deviceId = 'AGV-17'
function labFor(t: test.TestContext) {
  const store = new Repository(':memory:')
  t.after(() => store.close())
  return new Lab(store)
}

test('A negative PUBACK ends a planned burst without claiming eight attempts', async (t) => {
  const lab = labFor(t)
  await lab.execute({ type: 'policy', deviceId, version: 1, publish: false })
  const { events, run } = await lab.execute({ type: 'run', scenario: 'burst', deviceId })
  assert.equal(run?.status, 'terminated_early')
  assert.equal(run?.metrics?.plannedMessages, 8)
  assert.equal(run?.metrics?.attemptedMessages, 1)
  assert.equal(run?.metrics?.deniedMessages, 1)
  assert.equal(run?.metrics?.terminationReason, 'policy_disabled')
  assert.equal(run?.metrics?.receivedCount, 0)
  assert.equal(events[1].ack?.type, 'puback')
  assert.ok(events[1].ack!.code >= 128)
  assert.equal(events[1].verified, true)
  assert.deepEqual(lab.store.runs()[0].metrics, run.metrics)
})

test('Positive and negative ACKs are attached to each decision; static ACL rejects wrong topics', async (t) => {
  const lab = labFor(t)
  for (const scenario of [
    'normal',
    'wrong_topic',
    'invalid',
    'subscribe',
    'unknown',
    'identity_mismatch',
    'protocol_rejected',
  ] as const) {
    const { events, run } = await lab.execute({ type: 'run', deviceId, scenario })
    assert.equal(events[0].ack?.type, 'connack')
    assert.ok(
      events.every((d) => {
        const accepted =
          d.ack?.type === 'connack' && d.ack.protocolVersion !== undefined && d.ack.protocolVersion < 5
            ? d.ack.code === 0
            : (d.ack?.code ?? 0) < 128
        return d.verified && d.ack && accepted === (d.expected === 'allow')
      }),
    )
    const last = events.at(-1)!
    assert.equal(last.baseline, scenario === 'normal' ? 'allow' : 'deny')
    assert.equal(
      last.ack?.type,
      scenario === 'subscribe' ? 'suback' : events.length === 1 ? 'connack' : 'puback',
    )
    assert.equal(run?.metrics?.uniqueDelivered, scenario === 'normal' ? 1 : 0)
    assert.equal(run?.metrics?.missingCount, 0)
    assert.equal(run?.status, 'completed')
  }
})

test('Simulated recovery retains the rate alert but explains the buffered measurements', async (t) => {
  const lab = labFor(t)
  const { events, run, overview } = await lab.execute({ type: 'run', deviceId, scenario: 'recovery' })
  assert.equal(run?.metrics?.uniqueDelivered, 8)
  assert.equal(events.at(-1)?.flow, 'recovery')
  assert.equal(events[1].sample?.historical, true)
  assert.equal(events.at(-1)?.sequence, 8)
  assert.equal(overview.alerts[0].flow, 'recovery')
  assert.equal(lab.store.devices().find((d) => d.id === deviceId)?.status, 'active')
})

test('Evidence endpoint validates id, returns exact, ordered events and paginates runs', async () => {
  process.env.CELLGUARD_DB = ':memory:'
  const base = 'http://127.0.0.1:3000'
  const headers = {
    host: '127.0.0.1:3000',
    origin: base,
    'x-cellguard': 'lab',
    'content-type': 'application/json',
  }
  const read = (query: string) => handle(new Request(`${base}/api/${query}`, { headers }))
  const res = await handle(
    new Request(`${base}/api/lab`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ type: 'run', deviceId, scenario: 'burst' }),
    }),
  )
  const { events, overview, run } = await res.json()
  const id = overview.alerts[0].id
  const { items, exact } = await (await read(`evidence?alertId=${id}`)).json()
  assert.equal(exact, true)
  assert.deepEqual(
    items.map((d: { id: number }) => d.id),
    events.slice(1, 7).map((d: { id: number }) => d.id),
  )
  assert.equal((await read('evidence?alertId=-1')).status, 400)
  assert.equal((await read('evidence?alertId=999999')).status, 404)
  assert.equal((await (await read('runs?limit=1')).json()).items[0].id, run.id)
  assert.equal((await (await read('runs?offset=1')).json()).items.length, 0)
  const detail = await (await read(`runs?runId=${run.id}`)).json()
  assert.equal(detail.run.snapshot.devices[0].expectedConnect, 'allow')
  assert.equal(detail.run.snapshot.devices[0].policy.version, 1)
  assert.doesNotMatch(JSON.stringify(detail), /password|credentialValue|observerKey/i)
  assert.match(
    (await read(`runs?runId=${run.id}&view=export`)).headers.get('content-disposition') ?? '',
    /attachment/,
  )
  assert.equal(detail.items.length, 9)
  assert.equal(detail.run.metrics.receivedCount, 8)
  assert.equal((await read('runs?runId=bad')).status, 400)
})

test('UTC filters compare actual instants, not string precision', () => {
  const from = '2026-12-21T12:00:00Z',
    to = '2026-12-21T12:00:00.500Z'
  assert.equal(historyQuery.parse({ from, to }).from, '2026-12-21T12:00:00.000Z')
  assert.equal(historyQuery.safeParse({ from: to, to: from }).success, false)
})
