import { topicFor, type Decision, type Device, type Reason } from '../../../backend/src/dto/contracts'
import { evaluate } from '../../../backend/src/services/policy'

const changes = {
  quarantine: { status: 'quarantined' },
  restore: { status: 'active' },
  disable: { publish: false },
  enable: { publish: true },
} as const

export type PreviewChange = keyof typeof changes
type Observation = Pick<Decision, 'deviceId' | 'action' | 'topic'>

interface FlowChange {
  topic: string
  count: number
  before: Reason
  after: Reason
}

interface PolicyImpact {
  sampled: number
  onTopic: number
  lost: number
  gained: number
  changed: number
  flows: FlowChange[]
}

export function previewPolicy(
  device: Device,
  items: readonly Observation[],
  change: PreviewChange,
): PolicyImpact {
  const proposed = { ...device, ...changes[change] }
  const counts = new Map<string, number>()
  let sampled = 0
  for (const { deviceId, action, topic } of items) {
    if (deviceId !== device.id || action !== 'publish' || !topic.trim()) continue
    counts.set(topic, (counts.get(topic) ?? 0) + 1)
    sampled++
    if (sampled === 100) break
  }

  const flows: FlowChange[] = []
  let lost = 0
  let gained = 0
  for (const [topic, count] of counts) {
    const before = evaluate(device, true, 'publish', topic)
    const after = evaluate(proposed, true, 'publish', topic)
    const wasAllowed = before === 'topic_allowed'
    const wouldAllow = after === 'topic_allowed'
    if (wasAllowed === wouldAllow) continue
    if (wasAllowed) lost += count
    else gained += count
    flows.push({ topic, count, before, after })
  }

  const onTopic = counts.get(topicFor(device)) ?? 0
  return { sampled, onTopic, lost, gained, changed: lost + gained, flows }
}
