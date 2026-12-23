import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { topicFor, type Decision, type Device } from '../../backend/src/dto/contracts'
import { PolicyPreview } from '../src/components/PolicyPreview'
import { previewPolicy } from '../src/entities/preview'

const device: Device = Object.freeze({
  id: 'AGV-07',
  kind: 'AGV',
  zone: 'B',
  status: 'active',
  publish: true,
  version: 4,
})
const topic = topicFor(device)
const publish = {
  deviceId: device.id,
  action: 'publish',
  topic,
  version: 1,
  result: 'deny',
  reason: 'bad_credential',
} satisfies Pick<Decision, 'deviceId' | 'action' | 'topic' | 'version' | 'result' | 'reason'>
const wrongTopic = { ...publish, topic: 'plant/zone-x/AGV-07/telemetry' }

test('The initial preview is a closed disclosure without results or controls', () => {
  const html = renderToStaticMarkup(createElement(PolicyPreview, { device }))
  assert.match(html, /<details\b[^>]*><summary\b[^>]*>Xem trước tác động<\/summary><\/details>/)
  assert.doesNotMatch(html, /\bopen\b/)
})

test('Quarantine re-evaluates the current policy with valid identity and groups repeated publishes', () => {
  const sample = Object.freeze([publish, wrongTopic, publish])
  assert.deepEqual(previewPolicy(device, sample, 'quarantine'), {
    sampled: 3,
    onTopic: 2,
    lost: 2,
    gained: 0,
    changed: 2,
    flows: [{ topic, count: 2, before: 'topic_allowed', after: 'quarantined' }],
  })
})

test('Restore keeps the publish flag and does not grant access to other topics', () => {
  const isolated = { ...device, status: 'quarantined' } as const
  const sample = [wrongTopic, { ...publish, result: 'allow', reason: 'topic_allowed' }] as const
  const restored = previewPolicy(isolated, sample, 'restore')
  assert.equal(restored.gained, 1)
  assert.deepEqual(restored.flows, [{ topic, count: 1, before: 'quarantined', after: 'topic_allowed' }])
  assert.equal(previewPolicy({ ...isolated, publish: false }, sample, 'restore').changed, 0)
})

test('Publish switches change only permission, never device status', () => {
  const disabled = { ...device, publish: false }
  assert.equal(previewPolicy(device, [publish], 'disable').lost, 1)
  assert.equal(previewPolicy(disabled, [publish], 'enable').gained, 1)
  assert.equal(previewPolicy(device, [publish], 'enable').changed, 0)
  for (const status of ['quarantined', 'revoked'] as const) {
    assert.equal(previewPolicy({ ...disabled, status }, [publish], 'enable').changed, 0)
  }
})

test('No synthetic flow for empty history, other devices, non-publish actions or missing topics', () => {
  const ignored = [
    { ...publish, deviceId: 'AGV-08' },
    { ...publish, action: 'connect' },
    { ...publish, action: 'subscribe' },
    { ...publish, topic: '' },
  ] as const
  for (const sample of [[], ignored]) {
    assert.deepEqual(previewPolicy(device, sample, 'disable'), {
      sampled: 0,
      onTopic: 0,
      lost: 0,
      gained: 0,
      changed: 0,
      flows: [],
    })
  }
})

test('Only the latest 100 publishes count; a different denial reason is not a permission change', () => {
  const sample = [...Array.from({ length: 100 }, () => wrongTopic), publish]
  const impact = previewPolicy(device, sample, 'quarantine')
  assert.equal(impact.sampled, 100)
  assert.equal(impact.onTopic, 0)
  assert.equal(impact.changed, 0)
  assert.deepEqual(impact.flows, [])
})
