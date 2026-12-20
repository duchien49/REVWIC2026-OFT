import { labConfig } from '../../../../config/lab'
import { topicFor, type Action, type Device, type Reason, type Result } from '../dto/contracts'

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

interface RateEntry {
  at: number
  timestamp: string
}

export interface RateObservation {
  observed: number
  windowStartAt: string
}

export class RateMeter {
  constructor(private readonly windows = new Map<string, RateEntry[]>()) {}

  fork(): RateMeter {
    return new RateMeter(new Map([...this.windows].map(([id, events]) => [id, [...events]])))
  }

  record(id: string, at: number): number
  record(id: string, at: number, timestamp: string): RateObservation
  record(id: string, at: number, timestamp?: string): number | RateObservation {
    const recent = (this.windows.get(id) ?? []).filter((event) => at - event.at < labConfig.windowMs)
    const recordedAt = timestamp ?? new Date(at).toISOString()
    this.windows.set(id, [...recent, { at, timestamp: recordedAt }])
    const observed = recent.length + 1
    return timestamp === undefined
      ? observed
      : { observed, windowStartAt: recent[0]?.timestamp ?? recordedAt }
  }
}
