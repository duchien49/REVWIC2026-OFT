import type { z } from 'zod'
import type { device, operation } from '../schemas/input'
import type { labConfig } from '../../../../config/lab'
import type { FlowKind, FlowSample } from '../services/context'

export type Device = z.infer<typeof device>
export type Operation = z.infer<typeof operation>
export type Scenario = (typeof labConfig.scenarios)[number]
export type Result = 'allow' | 'deny'
export type Action = 'connect' | 'publish' | 'subscribe'
export interface Acknowledgment {
  type: 'connack' | 'puback' | 'suback'
  code: number
  timestamp: string
  protocolVersion?: 3 | 4 | 5
  packetId?: number
}
export type Reason =
  | 'authenticated'
  | 'topic_allowed'
  | 'unknown_device'
  | 'bad_credential'
  | 'identity_mismatch'
  | 'protocol_rejected'
  | 'quarantined'
  | 'revoked'
  | 'topic_not_allowed'
  | 'policy_disabled'

export interface Decision {
  id: number
  runId: string
  timestamp: string
  deviceId: string
  scenario: Scenario
  action: Action
  topic: string
  version: number
  result: Result
  reason: Reason
  expected: Result
  baseline: Result
  latencyMs: number
  observed: number
  windowStartAt?: string
  delivered: boolean
  ack?: Acknowledgment
  verified?: boolean
  sequence?: number
  receipts?: number
  sample?: FlowSample
  flow?: FlowKind
  baselineMs?: number
}

export interface Alert {
  id: number
  deviceId: string
  ruleId: 'publish_rate_window'
  runId: string
  timestamp: string
  observed: number
  windowStartAt?: string | null
  acknowledged: boolean
  flow?: FlowKind
}

export interface RunMetrics {
  plannedMessages: number
  attemptedMessages: number
  acceptedMessages: number
  deniedMessages: number
  receivedCount: number
  uniqueDelivered: number
  duplicateCount: number
  missingCount: number
  outOfOrderCount: number
  verificationErrors: number
  terminationReason: string | null
}

export interface RunRecord {
  id: string
  startedAt: string
  completedAt: string | null
  status: 'running' | 'completed' | 'terminated_early' | 'failed' | 'interrupted'
  scenarios: Scenario[]
  decisionCount: number | null
  failureType: string | null
  metrics?: RunMetrics
  snapshot?: RunSnapshot
}

export interface RunSnapshot {
  source: 'synthetic-loopback'
  revision: string
  threshold: number
  windowMs: number
  broker: string
  mqtt: string
  devices: Array<{
    deviceId: string
    scenario: Scenario
    policy?: Device
    expectedConnect: Result
    expectedTopic: Result
    plannedMessages: number
  }>
}

export interface Audit {
  id: number
  timestamp: string
  deviceId: string
  actor: string
  before: string
  after: string
}

export interface Stats {
  allow: number
  deny: number
  alerts: number
  expectedDeny: number
  blocked: number
  baselineBlocked: number
  falseDenies: number
  baselineFalseDenies: number
  averageMs: number | null
  delivered: number
}

export interface Overview {
  devices: Device[]
  decisions: Decision[]
  alerts: Alert[]
  audit: Audit[]
  stats: Stats
}

export interface History {
  items: Decision[]
  total: number
}
export interface ResponseData {
  events: Decision[]
  overview: Overview
  run?: RunRecord
}

export interface Evidence extends History {
  exact: boolean
}
export interface RunDetail {
  run: RunRecord
  items: Decision[]
  diagnostics?: Decision[]
}

export function topicFor(d: Device): string {
  return `plant/zone-${d.zone.toLowerCase()}/${d.id}/telemetry`
}
