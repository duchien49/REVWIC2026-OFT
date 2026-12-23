import assert from 'node:assert/strict'
import { mkdtempDisposableSync } from 'node:fs'
import net from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { duplexPair } from 'node:stream'
import test from 'node:test'
import type { Decision, Scenario } from '../../src/dto/contracts'
import { Repository } from '../../src/repositories/repository'
import { Lab } from '../../src/services/lab'
import { exchange } from '../../src/infra/broker'

// Keep the MQTT exchange and RateMeter real, but never bind or connect a TCP socket.
function fixture(t: test.TestContext, path = ':memory:') {
  let listener: net.Server
  t.mock.method(net.Server.prototype, 'listen', function (this: net.Server) {
    listener = this
    queueMicrotask(() => this.emit('listening'))
    return this
  })
  t.mock.method(net.Server.prototype, 'address', () => ({ address: '127.0.0.1', family: 'IPv4', port: 1883 }))
  t.mock.method(net, 'createConnection', () => {
    const [client, peer] = duplexPair()
    listener.emit('connection', peer)
    return client
  })

  const db = new Repository(path)
  const lab = new Lab(db)
  const run = async (scenario: Scenario, deviceId = 'AGV-01') => {
    const { events } = await lab.execute({ type: 'run', deviceId, scenario })
    return events.filter((event) => event.action === 'publish')
  }
  return { db, run }
}

function assertEvidence(db: Repository, expected: Decision[]): void {
  assert.equal(expected.length, 6)
  assert.ok(expected.every((event) => event.deviceId === 'AGV-01' && event.result === 'allow'))
  const trigger = expected[5]
  const { alerts, alertEvidence, decisions } = db.export()
  assert.equal(alerts.length, 1)
  const [alert] = alerts
  assert.equal(alert.id, trigger.id)
  assert.equal(alert.runId, trigger.runId)
  assert.equal(alert.deviceId, trigger.deviceId)
  assert.equal(alert.observed, 6)
  const ids = expected.map((event) => event.id)
  assert.ok(ids.every((id, i) => id > (ids[i - 1] ?? 0)))
  const evidence = db.evidence(alert.id)
  assert.equal(evidence.exact, true)
  assert.equal(evidence.total, 6)
  assert.deepEqual(
    evidence.items.map((item: Decision) => item.id),
    ids,
  )
  assert.deepEqual(
    evidence.items,
    ids.map((id) => decisions.find((event) => event.id === id)),
  )
  assert.ok(Array.isArray(alertEvidence))
  assert.deepEqual(
    alertEvidence.map((link) => ({ ...link })).sort((a, b) => a.decisionId - b.decisionId),
    expected.map(({ id }) => ({ alertId: trigger.id, decisionId: id })),
  )
}

test('Equal timestamps: evidence spans normal runs and stops at the triggering burst publish', async (t) => {
  const { db, run } = fixture(t)
  t.after(() => db.close())
  // Freeze serialized timestamps only: Date.now() deadlines and performance.now() still advance.
  const timestamp = '2026-12-21T12:00:00.000Z'
  t.mock.method(Date.prototype, 'toISOString', () => timestamp)
  const [first] = await run('normal')
  const [other] = await run('normal', 'AGV-02')
  const [denied] = await run('wrong_topic')
  const [second] = await run('normal')
  const burst = await run('burst')

  assert.equal(other.deviceId, 'AGV-02')
  assert.equal(other.result, 'allow')
  assert.equal(denied.result, 'deny')
  assert.notEqual(first.runId, second.runId)
  assert.notEqual(second.runId, burst[0].runId)
  assert.equal(burst.length, 8)
  assert.ok([first, other, denied, second, ...burst].every((event) => event.timestamp === timestamp))
  assert.deepEqual(
    burst.map((event) => event.observed),
    [3, 4, 5, 6, 7, 8, 9, 10],
  )
  assertEvidence(db, [first, second, ...burst.slice(0, 4)])
})

test('Failed completion rolls back decisions, alerts and links without advancing the meter', async (t) => {
  const { db, run } = fixture(t)
  t.after(() => db.close())
  const before = db.overview(true)
  const finish = db.finishRun.bind(db)
  const failure = new Error('Simulated completion failure')
  const mock = t.mock.method(db, 'finishRun', (...args: Parameters<Repository['finishRun']>) => {
    if (args[2] === 'completed') throw failure
    return finish(...args)
  })
  await assert.rejects(run('burst'), (error) => error === failure)
  mock.mock.restore()

  const failed = db.export()
  assert.equal(failed.runs.length, 1)
  assert.equal(failed.runs[0].status, 'failed')
  assert.deepEqual(failed.runs[0].scenarios, ['burst'])
  const [next] = await run('normal')
  assert.equal(next.observed, 1)
  assert.equal(next.result, 'allow')
  assert.equal(failed.decisions.length, 0)
  assert.deepEqual(failed.alerts, [])
  assert.deepEqual(failed.alertEvidence, [])
  assert.deepEqual(failed.devices, before.devices)
  assert.deepEqual(failed.audit, before.audit)
  assert.equal(db.runs().find((run) => run.id === next.runId)?.status, 'completed')
  assert.equal(db.overview().stats.alerts, 0)
})

test('Reopening SQLite interrupts only the unfinished run and preserves committed evidence', async (t) => {
  using dir = mkdtempDisposableSync(join(tmpdir(), 'cellguard-evidence-'))
  const path = join(dir.path, 'lab.sqlite')
  const { db, run } = fixture(t, path)
  const pendingId = '00000000-000'
  let committed: ReturnType<Repository['export']>
  let expected: Decision[]
  try {
    const [first] = await run('normal')
    const burst = await run('burst')
    expected = [first, ...burst.slice(0, 5)]
    committed = db.export()
    db.beginRun({
      id: pendingId,
      startedAt: new Date().toISOString(),
      completedAt: null,
      status: 'running',
      scenarios: ['normal'],
      decisionCount: 0,
      failureType: null,
    })
    assert.equal(db.runs().find((run) => run.id === pendingId)?.status, 'running')
  } finally {
    db.close()
  }

  const reopened = new Repository(path)
  try {
    const restored = reopened.export()
    assert.equal(restored.runs.find((run) => run.id === pendingId)?.status, 'interrupted')
    assert.equal(restored.runs.length, committed.runs.length + 1)
    for (const saved of committed.runs) {
      assert.equal(saved.status, 'completed')
      assert.deepEqual(
        restored.runs.find((run) => run.id === saved.id),
        saved,
      )
    }
    assert.deepEqual(restored.decisions, committed.decisions)
    assert.deepEqual(restored.alerts, committed.alerts)
    assertEvidence(reopened, expected)
  } finally {
    reopened.close()
  }
})

test('Five allowed publishes do not alert; the sixth alone crosses the threshold', async (t) => {
  const { db, run } = fixture(t)
  t.after(() => db.close())
  for (let count = 1; count <= 5; count++) {
    const [publish] = await run('normal')
    assert.equal(publish.result, 'allow')
    assert.equal(publish.observed, count)
    assert.deepEqual(db.overview().alerts, [])
  }
  const [sixth] = await run('normal')
  assert.equal(sixth.result, 'allow')
  assert.equal(sixth.observed, 6)
  const { alerts } = db.overview()
  assert.equal(alerts.length, 1)
  assert.equal(alerts[0].id, sixth.id)
  assert.equal(alerts[0].observed, 6)
})

test('Opening another lab does not interrupt a live run; only its owner may close it', () => {
  using dir = mkdtempDisposableSync(join(tmpdir(), 'cellguard-owner-'))
  const path = join(dir.path, 'lab.sqlite')
  const a = new Repository(path)
  const id = '00000000-002'
  a.beginRun({
    id,
    status: 'running',
    startedAt: new Date().toISOString(),
    completedAt: null,
    decisionCount: 0,
    failureType: null,
    scenarios: ['normal'],
  })
  const b = new Repository(path)
  try {
    assert.equal(b.run(id).status, 'running')
    assert.throws(() => b.failRun(id, 'OtherOwner'))
    a.failRun(id, 'Aborted')
    assert.equal(b.run(id).failureType, 'Aborted')
  } finally {
    b.close()
    a.close()
  }
})

test('Interleaved publishes from a second lab are not part of the first meter', async (t) => {
  using dir = mkdtempDisposableSync(join(tmpdir(), 'cellguard-isolation-'))
  const path = join(dir.path, 'lab.sqlite')
  const { db, run } = fixture(t, path)
  const other = new Repository(path)
  try {
    const [first] = await run('normal')
    const foreign = await new Lab(other).execute({ type: 'run', deviceId: 'AGV-01', scenario: 'normal' })
    const burst = await run('burst')
    assertEvidence(db, [first, ...burst.slice(0, 5)])
    assert.ok(!db.evidence(burst[4].id).items.some((event) => event.runId === foreign.run?.id))
  } finally {
    other.close()
    db.close()
  }
})

test('A verification mismatch is replayable but cannot advance counters or rate windows', async () => {
  using dir = mkdtempDisposableSync(join(tmpdir(), 'cellguard-diagnostics-'))
  const path = join(dir.path, 'lab.sqlite')
  const store = new Repository(path)
  const reader = new Repository(path)
  let inject = true
  const lab = new Lab(store, async (...args: Parameters<typeof exchange>) => {
    const result = await exchange(...args)
    if (inject) {
      inject = false
      Object.assign(result.events[1], { verified: false, delivered: false, receipts: 0 })
      Object.assign(result.metrics, {
        verificationErrors: 1,
        missingCount: 1,
        uniqueDelivered: 7,
        receivedCount: 7,
      })
    }
    return result
  })
  try {
    await assert.rejects(lab.execute({ type: 'run', deviceId: 'AGV-01', scenario: 'burst' }), /không khớp/)
    const [run] = reader.runs()
    assert.equal(run.status, 'failed')
    const detail = reader.detail(run.id)
    assert.equal(detail.items.length, 0)
    assert.equal(detail.diagnostics?.length, 9)
    assert.equal(detail.diagnostics?.[1].ack?.code, 0)
    assert.equal(detail.diagnostics?.[1].delivered, false)
    const report = reader.export()
    assert.deepEqual(report.failedExchanges, [{ runId: run.id, events: detail.diagnostics }])
    assert.equal(report.stats.allow, 0)
    assert.equal(report.alerts.length, 0)
    assert.doesNotMatch(JSON.stringify(report), /password|observerKey|credentialValue/i)
    const next = await lab.execute({ type: 'run', deviceId: 'AGV-01', scenario: 'normal' })
    assert.equal(next.events[1].observed, 1)
    assert.equal(reader.detail(next.run!.id).diagnostics, undefined)
  } finally {
    reader.close()
    store.close()
  }
})

test('Legacy alerts without saved decision links never claim exact evidence', async (t) => {
  using dir = mkdtempDisposableSync(join(tmpdir(), 'cellguard-legacy-'))
  const path = join(dir.path, 'legacy.sqlite')
  const { db, run } = fixture(t, path)
  let trigger = 0
  try {
    trigger = (await run('burst'))[5].id
  } finally {
    db.close()
  }
  const oldDb = new DatabaseSync(path)
  try {
    oldDb.exec('DROP TABLE alert_evidence; DROP TABLE run_metrics; DROP TABLE run_inputs')
  } finally {
    oldDb.close()
  }
  const migrated = new Repository(path)
  try {
    const evidence = migrated.evidence(trigger)
    assert.equal(evidence.exact, false)
    assert.equal(evidence.total, 6)
    assert.equal(evidence.items.at(-1)?.id, trigger)
    assert.equal(migrated.runs()[0].metrics, undefined)
    assert.equal(migrated.overview().alerts[0].id, trigger)
  } finally {
    migrated.close()
  }
})
