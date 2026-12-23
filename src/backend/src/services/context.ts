import { labConfig } from '../../../../config/lab'

export interface FlowSample {
  generatedAt: number
  receivedAt: number
  historical: boolean
  reconnectedAt?: number
}

export type FlowKind = 'normal' | 'recovery' | 'burst' | 'unknown'

// Annotate the rate alarm only. This heuristic must never grant or revoke access.
export function classifyFlow(samples: readonly FlowSample[]): FlowKind {
  const { threshold, windowMs } = labConfig
  if (samples.length <= threshold) return 'normal'
  const times: number[] = []
  let historical = false
  for (const s of samples) {
    if (!Number.isFinite(s.generatedAt) || !Number.isFinite(s.receivedAt) || s.generatedAt > s.receivedAt)
      return 'unknown'
    if (s.historical) {
      if (
        s.reconnectedAt == null ||
        !Number.isFinite(s.reconnectedAt) ||
        s.generatedAt >= s.reconnectedAt ||
        s.reconnectedAt > s.receivedAt
      )
        return 'unknown'
      historical = true
    }
    times.push(s.generatedAt)
  }
  times.sort((a, b) => a - b)
  const generatedBurst = times.some((at, i) => i >= threshold && at - times[i - threshold] < windowMs)
  if (historical) return generatedBurst ? 'unknown' : 'recovery'
  return generatedBurst ? 'burst' : 'unknown'
}
