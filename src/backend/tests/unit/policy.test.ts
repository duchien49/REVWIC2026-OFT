import assert from 'node:assert/strict'
import test from 'node:test'
import { evaluate, RateMeter } from '../../src/services/policy'
import { operation } from '../../src/schemas/input'
import { verifyRequest } from '../../src/middleware/local'

const device = { id: 'AGV-01', kind: 'AGV', zone: 'A', status: 'active', publish: true, version: 1 } as const
const topic = 'plant/zone-a/AGV-01/telemetry'

test('Deny unless identity, state, action and topic match', () => {
  assert.equal(evaluate(device, true, 'publish', topic), 'topic_allowed')
  assert.equal(evaluate(device, true, 'subscribe', topic), 'topic_not_allowed')
  assert.equal(evaluate(device, true, 'publish', 'plant/#'), 'topic_not_allowed')
  assert.equal(evaluate(undefined, true, 'connect', ''), 'unknown_device')
  assert.equal(evaluate(device, false, 'connect', ''), 'bad_credential')
  assert.equal(evaluate({ ...device, status: 'revoked' }, true, 'publish', topic), 'revoked')
})

test('Rate windows are isolated and exclude the lower bound', () => {
  const meter = new RateMeter()
  assert.deepEqual(
    [0, 0, 0, 1, 1, 2].map((t) => meter.record('a', t)),
    [1, 2, 3, 4, 5, 6],
  )
  assert.equal(meter.record('b', 3), 1)
  assert.equal(meter.record('a', 3000), 4)
})

test('Reject unsupported actions, arbitrary network targets and oversized fleets', () => {
  for (const cmd of [
    { type: 'fleet', size: 101 },
    { type: 'run', deviceId: 'AGV-01', scenario: 'normal', host: 'example.com' },
    { type: 'register', id: 'a/#', zone: 'A', kind: 'AGV' },
    { type: 'run', deviceId: 'AGV-01', scenario: 'control' },
  ]) {
    assert.equal(operation.safeParse(cmd).success, false)
  }
})

test('Local write requests require the correct origin, content type and header', () => {
  const headers = {
    host: '127.0.0.1:3000',
    origin: 'http://127.0.0.1:3000',
    'x-cellguard': 'lab',
    'content-type': 'application/json',
  }
  const check = (change: Record<string, string>) =>
    verifyRequest(new Request(headers.origin, { method: 'POST', headers: { ...headers, ...change } }))
  assert.doesNotThrow(() => check({}))
  for (const change of [
    { origin: 'null' },
    { origin: 'https://example.com' },
    { host: 'example.com' },
    { 'x-cellguard': '' },
    { 'content-type': 'text/plain' },
  ]) {
    assert.throws(() => check({ ...headers, ...change }))
  }
})
