import assert from 'node:assert/strict'
import test from 'node:test'
import { Lab } from '../../src/services/lab'
import { Repository } from '../../src/repositories/repository'
import type { Scenario } from '../../src/dto/contracts'

function fixture(t: test.TestContext) {
  const store = new Repository(':memory:')
  t.after(() => store.close())
  const lab = new Lab(store)
  const run = async (scenario: Scenario, deviceId = 'AGV-01') => {
    const { events } = await lab.execute({ type: 'run', scenario, deviceId })
    return events.at(-1)!
  }
  return { lab, store, run }
}

test('MQTT over loopback: observer receives only the authorized publish', async (t) => {
  const { run, store } = fixture(t)
  for (const [scenario, reason, delivered] of [
    ['normal', 'topic_allowed', true],
    ['wrong_topic', 'topic_not_allowed', false],
    ['subscribe', 'topic_not_allowed', false],
    ['unknown', 'unknown_device', false],
    ['invalid', 'bad_credential', false],
    ['identity_mismatch', 'identity_mismatch', false],
    ['protocol_rejected', 'protocol_rejected', false],
  ] as const) {
    const last = await run(scenario)
    assert.equal(last.reason, reason)
    assert.equal(last.result, last.expected)
    assert.equal(last.delivered, delivered)
    assert.equal(store.overview().decisions[0].id, last.id)
  }
  assert.equal(store.overview().stats.blocked, 6)
  assert.doesNotMatch(JSON.stringify(store.export()), /password|secret|credentialValue/i)
})

test('Registry, quarantine, recovery, revoke, policy change and shadow ACL', async (t) => {
  const { lab, run, store } = fixture(t)
  const deviceId = 'GW-09'
  const register = { type: 'register', id: deviceId, kind: 'Gateway', zone: 'C' } as const
  await lab.execute(register)
  await assert.rejects(lab.execute(register), /đã/)
  assert.equal((await run('normal', deviceId)).topic, 'plant/zone-c/GW-09/telemetry')
  let version = 1
  for (const status of ['quarantined', 'revoked'] as const) {
    await lab.execute({ type: 'status', deviceId, status, version: version++ })
    const blocked = await run('normal', deviceId)
    assert.equal(blocked.reason, status)
    assert.equal(blocked.baseline, 'allow')
    await lab.execute({ type: 'status', deviceId, status: 'active', version: version++ })
    assert.equal((await run('normal', deviceId)).delivered, true)
  }
  await lab.execute({ type: 'policy', deviceId, publish: false, version })
  assert.equal((await run('normal', deviceId)).reason, 'policy_disabled')
  assert.equal(store.overview().audit.length, 6)
  assert.equal(store.overview().stats.baselineBlocked, 0)
})

test('Seeded AGVs can be quarantined and stale versions cannot overwrite newer policy', async (t) => {
  const { lab, store, run } = fixture(t)
  const deviceId = 'AGV-01'
  const first = store.devices()[0]
  await lab.execute({ type: 'status', deviceId, status: 'quarantined', version: 1 })
  assert.equal((await run('normal')).reason, 'quarantined')
  assert.throws(() => store.change({ ...first, version: 2, publish: false }, first))
  await assert.rejects(lab.execute({ type: 'policy', deviceId, publish: false, version: 1 }))
  await lab.execute({ type: 'status', deviceId, status: 'active', version: 2 })
  assert.equal((await run('normal')).delivered, true)
  assert.equal(store.overview().audit.length, 2)
})

test('Burst triggers an evidence-backed alert without blocking telemetry', async (t) => {
  const { lab, run, store } = fixture(t)
  const last = await run('burst')
  assert.equal(last.observed, 8)
  assert.equal(last.delivered, true)
  const [alert] = store.overview().alerts
  assert.equal(alert.observed, 6)
  assert.equal(alert.runId, last.runId)
  await lab.execute({ type: 'ack', id: alert.id })
  assert.equal(store.overview().stats.alerts, 0)
  await assert.rejects(lab.execute({ type: 'ack', id: alert.id }))
})

test('100 distinct clients, all deliveries and paged history', async (t) => {
  const { lab, store } = fixture(t)
  const batch = lab.execute({ type: 'fleet', size: 100 })
  await assert.rejects(lab.execute({ type: 'fleet', size: 30 }))
  const { events } = await batch
  assert.equal(events.length, 200)
  assert.equal(events.filter((event) => event.delivered).length, 100)
  assert.equal(store.overview().devices.length, 100)
  assert.equal(store.history(10, 'allow', 'AGV-').items.length, 20)
  assert.equal(store.export().decisions.length, 200)
})
