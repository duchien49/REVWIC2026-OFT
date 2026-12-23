import type { Action, Acknowledgment, Decision, RunMetrics } from '../dto/contracts'

const ackType: Record<Action, Acknowledgment['type']> = {
  connect: 'connack',
  publish: 'puback',
  subscribe: 'suback',
}

type Observation = Pick<Decision, 'action' | 'result' | 'expected' | 'ack' | 'delivered'>

export function verified({ action, result, expected, ack, delivered }: Observation): boolean {
  if (!ack || ack.type !== ackType[action] || expected !== result) return false
  const accepted =
    ack.type === 'connack' && ack.protocolVersion !== undefined && ack.protocolVersion < 5
      ? ack.code === 0
      : ack.code < 128
  return accepted === (result === 'allow') && delivered === (action === 'publish' && result === 'allow')
}

export class DeliveryLedger {
  private readonly receipts = new Map<string, number>()
  private readonly highest = new Map<string, number>()
  receivedCount = 0
  outOfOrderCount = 0

  get uniqueDelivered(): number {
    return this.receipts.size
  }

  observe(device: string, topic: string, sequence: number): void {
    const key = JSON.stringify([device, topic, sequence])
    const count = this.receipts.get(key) ?? 0
    this.receipts.set(key, count + 1)
    this.receivedCount++
    if (count) return
    const max = this.highest.get(device) ?? 0
    if (sequence < max) this.outOfOrderCount++
    this.highest.set(device, Math.max(max, sequence))
  }

  count(device: string, topic: string, sequence: number): number {
    return this.receipts.get(JSON.stringify([device, topic, sequence])) ?? 0
  }
}

export function summarize(events: Decision[], ledger: DeliveryLedger, plannedMessages: number): RunMetrics {
  const publishes = events.filter((event) => event.action === 'publish')
  const denied = publishes.filter((event) => event.result === 'deny').length
  const stopped = publishes.length < plannedMessages
  return {
    plannedMessages,
    attemptedMessages: publishes.length,
    acceptedMessages: publishes.length - denied,
    deniedMessages: denied,
    receivedCount: ledger.receivedCount,
    uniqueDelivered: ledger.uniqueDelivered,
    duplicateCount: ledger.receivedCount - ledger.uniqueDelivered,
    outOfOrderCount: ledger.outOfOrderCount,
    missingCount: publishes.filter((d) => d.result === 'allow' && !d.delivered).length,
    verificationErrors: events.filter((d) => !d.verified).length,
    terminationReason: stopped
      ? (events.find((d) => d.result === 'deny' && (d.scenario === 'burst' || d.scenario === 'recovery'))
          ?.reason ?? 'incomplete')
      : null,
  }
}
