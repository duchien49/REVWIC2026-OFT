import { labConfig } from '../../../../config/lab'
import { topicFor, type Action, type Device, type Reason, type Result } from '../dto/contracts'
import { classifyFlow, type FlowSample, type FlowKind } from './context'

export function evaluate(device: Device | undefined, valid: boolean, action: Action, topic: string): Reason {
  if (!device) return 'unknown_device'
  if (!valid) return 'bad_credential'
  if (device.status !== 'active') return device.status
  if (action === 'connect') return 'authenticated'
  if (action !== 'publish' || topic !== topicFor(device)) return 'topic_not_allowed'
  return device.publish ? 'topic_allowed' : 'policy_disabled'
}

// Shadow comparison only: the initial static ACL never learns about revocations or policy edits.
export function staticAcl(device: Device | undefined, valid: boolean, action: Action, topic: string): Result {
  if (!valid || !device) return 'deny'
  return action === 'connect' || (action === 'publish' && topic === topicFor(device)) ? 'allow' : 'deny'
}

export interface PublishRef {
  runId: string
  sequence: number
}

interface RateEntry {
  at: number
  timestamp: string
  sample?: FlowSample
  source?: PublishRef
}

export interface RateObservation {
  observed: number
  windowStartAt: string
  flow: FlowKind
}

export class RateMeter {
  // A fork is one run. Freeze the first triggering window before any later publish arrives.
  private readonly triggers = new Map<string, PublishRef[]>()
  constructor(private readonly windows = new Map<string, RateEntry[]>()) {}

  evidence(deviceId: string): readonly PublishRef[] {
    return this.triggers.get(deviceId) ?? []
  }

  fork(): RateMeter {
    return new RateMeter(new Map([...this.windows].map(([id, events]) => [id, [...events]])))
  }

  record(id: string, at: number): number
  record(id: string, at: number, timestamp: string, sample?: FlowSample, source?: PublishRef): RateObservation
  record(
    id: string,
    at: number,
    timestamp?: string,
    sample?: FlowSample,
    source?: PublishRef,
  ): number | RateObservation {
    const recent = (this.windows.get(id) ?? []).filter((event) => at - event.at < labConfig.windowMs)
    const recordedAt = timestamp ?? new Date(at).toISOString()
    recent.push({ at, timestamp: recordedAt, sample, source })
    this.windows.set(id, recent)
    if (recent.length > labConfig.threshold && !this.triggers.has(id)) {
      this.triggers.set(
        id,
        recent.flatMap((event) => event.source ?? []),
      )
    }
    if (timestamp === undefined) return recent.length
    const samples = recent.flatMap((event) => event.sample ?? [])
    return {
      observed: recent.length,
      windowStartAt: recent[0].timestamp,
      flow: samples.length === recent.length ? classifyFlow(samples) : 'unknown',
    }
  }
}
