import test from 'node:test'
import assert from 'node:assert/strict'
import { classifyFlow } from '../../src/services/context'
import { DeliveryLedger, verified } from '../../src/services/verification'

test('Correlate unique, duplicate, missing and out-of-order packets per device', () => {
  const ledger = new DeliveryLedger()
  for (const seq of [1, 1, 3, 2]) ledger.observe('a', 't', seq)
  ledger.observe('b', 't', 1)
  assert.equal(ledger.count('a', 't', 1), 2)
  assert.equal(ledger.count('a', 't', 4), 0)
  assert.equal(ledger.count('b', 't', 1), 1)
  assert.equal(ledger.count('a', 'other', 1), 0)
  assert.equal(ledger.receivedCount, 5)
  assert.equal(ledger.uniqueDelivered, 4)
  assert.equal(ledger.outOfOrderCount, 1)
})

test('Verification compares independent label, decision, ACK and delivery', () => {
  const event = {
    action: 'publish',
    result: 'allow',
    expected: 'allow',
    ack: { type: 'puback', code: 0, timestamp: '2026-12-21T12:00:00.000Z' },
    delivered: true,
  } as const
  assert.equal(verified(event), true)
  assert.equal(verified({ ...event, expected: 'deny' }), false)
  assert.equal(verified({ ...event, delivered: false }), false)
  assert.equal(verified({ ...event, ack: { ...event.ack, code: 135 } }), false)
  assert.equal(verified({ ...event, ack: { ...event.ack, type: 'connack' } }), false)
  assert.equal(verified({ ...event, ack: undefined }), false)
  assert.equal(
    verified({
      ...event,
      action: 'connect',
      result: 'deny',
      expected: 'deny',
      delivered: false,
      ack: { type: 'connack', code: 5, protocolVersion: 4, timestamp: '2026-12-21T12:00:00.000Z' },
    }),
    true,
  )
})

test('Flow classification requires corroboration; time alone does not excuse a burst', () => {
  const live = Array.from({ length: 6 }, (_, i) => ({
    generatedAt: 9000 + i,
    receivedAt: 9050 + i,
    historical: false,
  }))
  assert.equal(classifyFlow(live.slice(0, 5)), 'normal')
  assert.equal(classifyFlow(live), 'burst')
  const replay = live.map((s, i) => ({ ...s, generatedAt: i * 1000, historical: true, reconnectedAt: 8900 }))
  assert.equal(classifyFlow(replay), 'recovery')
  assert.equal(classifyFlow(replay.map((s) => ({ ...s, reconnectedAt: undefined }))), 'unknown')
  assert.equal(classifyFlow(live.map((s) => ({ ...s, generatedAt: s.receivedAt + 10 }))), 'unknown')
  assert.equal(classifyFlow(live.map((s) => ({ ...s, historical: true, reconnectedAt: 9040 }))), 'unknown')
})
