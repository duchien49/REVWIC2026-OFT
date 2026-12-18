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

export class RateMeter {
  constructor(private readonly windows = new Map<string, number[]>()) {}

  fork(): RateMeter {
    return new RateMeter(new Map(this.windows))
  }

  record(id: string, now: number): number {
    const recent = (this.windows.get(id) ?? []).filter((t) => now - t < labConfig.windowMs)
    this.windows.set(id, [...recent, now])
    return recent.length + 1
  }
}
