import { labConfig } from '../../../../config/lab'
import { classifyFlow, type FlowKind, type FlowSample } from '../../../backend/src/services/context'

const { threshold, windowMs, burstSize } = labConfig
const priority: FlowKind[] = ['burst', 'unknown', 'recovery', 'normal']
type Rule = 'threshold' | 'context'
type Verdict = Record<Rule, FlowKind>

interface Scenario {
  name: string
  truth: 'steady' | 'burst'
  intervalMs: number
  gap?: readonly [number, number]
  hideReconnect?: boolean
}

const workload: Scenario[] = [
  { name: 'Bình thường', truth: 'steady', intervalMs: 1000 },
  { name: 'Di chuyển', truth: 'steady', intervalMs: 800, gap: [2400, 3900] },
  { name: 'Đứt và gửi bù', truth: 'steady', intervalMs: 1000, gap: [0, 8000] },
  { name: 'Burst thật', truth: 'burst', intervalMs: 100 },
  { name: 'Thiếu mốc nối lại', truth: 'steady', intervalMs: 1000, gap: [0, 8000], hideReconnect: true },
]

export interface NetworkProfile {
  label: string
  delayMs: number
  jitterMs: number
  outageMs: number
}

interface Replay extends Verdict {
  windows: (Verdict & { at: number; count: number })[]
}

type Scores = Record<'fp' | 'fn' | 'tp' | 'tn' | 'unknown', number> &
  Record<'recall' | 'fpr' | 'coverage', number | null>

export interface ExperimentReport {
  source: 'synthetic-offline'
  seed: number
  rule: { threshold: number; windowMs: number }
  profiles: {
    config: NetworkProfile
    traces: (Scenario & Replay & { samples: FlowSample[] })[]
    meanMs: number
    p95Ms: number
    threshold: Scores
    context: Scores
  }[]
}

export function replay(samples: readonly FlowSample[]): Replay {
  const arrivals = [...samples].sort((a, b) => a.receivedAt - b.receivedAt)
  const times = new Set(arrivals.map((s) => s.receivedAt))
  const windows = [...times].map((at): Replay['windows'][number] => {
    const group = arrivals.filter((s) => s.receivedAt > at - windowMs && s.receivedAt <= at)
    const count = group.length
    return { at, count, threshold: count > threshold ? 'burst' : 'normal', context: classifyFlow(group) }
  })
  const verdict = (rule: Rule) => priority.find((kind) => windows.some((w) => w[rule] === kind)) ?? 'unknown'
  return { windows, threshold: verdict('threshold'), context: verdict('context') }
}

export function score(traces: readonly (Verdict & Pick<Scenario, 'truth'>)[], rule: Rule): Scores {
  const known = traces.filter((t) => t[rule] !== 'unknown')
  const positive = known.filter((t) => t.truth === 'burst').length
  const negative = known.length - positive
  const alarms = known.filter((t) => t[rule] === 'burst')
  const tp = alarms.filter((t) => t.truth === 'burst').length
  const fp = alarms.length - tp
  return {
    tp,
    fp,
    fn: positive - tp,
    tn: negative - fp,
    recall: positive ? tp / positive : null,
    fpr: negative ? fp / negative : null,
    unknown: traces.length - known.length,
    coverage: traces.length ? known.length / traces.length : null,
  }
}

function deliver(
  { intervalMs, gap, hideReconnect }: Scenario,
  config: NetworkProfile,
  noise: readonly number[],
): FlowSample[] {
  return noise.map((u, i) => {
    const generatedAt = i * intervalMs
    const ready = Math.max(generatedAt, config.outageMs)
    const sentAt = gap && ready >= gap[0] ? Math.max(ready, gap[1]) : ready
    const historical = sentAt > generatedAt
    return {
      generatedAt,
      historical,
      receivedAt: sentAt + config.delayMs + Math.round(u * config.jitterMs),
      ...(historical && !hideReconnect ? { reconnectedAt: sentAt } : {}),
    }
  })
}

export function experiment(seed: number, configs: readonly NetworkProfile[]): ExperimentReport {
  // Common random numbers: the same draw for message i in every paired replay.
  let state = seed
  const noise = Array.from({ length: burstSize }, () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return state / 2 ** 32
  })
  const profiles = configs.map((config) => {
    const traces = workload.map((scenario) => {
      const samples = deliver(scenario, config, noise)
      return { ...scenario, samples, ...replay(samples) }
    })
    const times = traces
      .flatMap((t) => t.samples.map((s) => s.receivedAt - s.generatedAt))
      .sort((a, b) => a - b)
    return {
      config: { ...config },
      traces,
      meanMs: times.reduce((sum, ms) => sum + ms, 0) / times.length,
      p95Ms: times[Math.ceil(times.length * 0.95) - 1],
      threshold: score(traces, 'threshold'),
      context: score(traces, 'context'),
    }
  })
  return { source: 'synthetic-offline', seed, rule: { threshold, windowMs }, profiles }
}
