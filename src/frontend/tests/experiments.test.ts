import assert from 'node:assert/strict'
import test from 'node:test'
import { labConfig } from '../../../config/lab'
import { experiment, replay, score } from '../src/entities/experiments'

const a = { label: 'A', delayMs: 50, jitterMs: 0, outageMs: 0 }
const b = { ...a, label: 'B', jitterMs: 200, outageMs: 2500 }

test('One verdict per trace; withholding reconnect evidence changes only the context verdict', () => {
  const [run] = experiment(42, [a, b]).profiles
  const verdicts = run.traces.map((t) => [t.truth, t.threshold, t.context])
  assert.deepEqual(verdicts, [
    ['steady', 'normal', 'normal'],
    ['steady', 'normal', 'normal'],
    ['steady', 'burst', 'recovery'],
    ['burst', 'burst', 'burst'],
    ['steady', 'burst', 'unknown'],
  ])
  const [, , recovery, , missing] = run.traces
  assert.deepEqual(
    recovery.samples.map(({ reconnectedAt, ...s }) => s),
    missing.samples,
  )
  assert.equal(run.threshold.fp, 2)
  assert.equal(run.threshold.fpr, 0.5)
  assert.equal(run.context.fp, 0)
  assert.equal(run.context.unknown, 1)
  assert.equal(run.context.coverage, 0.8)
  assert.equal(run.context.recall, 1)
})

test('Both rules use (t-windowMs, t], keep earlier bursts and exclude stale history', () => {
  const sample = (t: number) => ({ generatedAt: t, receivedAt: t, historical: false })
  const first = [0, 600, 1200, 1800, 2400].map(sample)
  const edge = replay([...first, sample(labConfig.windowMs)])
  assert.equal(edge.threshold, 'normal')
  assert.equal(edge.context, 'normal')
  const run = replay([{ ...sample(-5000), historical: true }, ...first, sample(2999), sample(9000)])
  assert.equal(run.threshold, 'burst')
  assert.equal(run.context, 'burst')
  assert.equal(run.windows.at(-1)?.count, 1)
})

test('An abstention is not a negative; zero denominators have no rate', () => {
  const missed = [{ truth: 'burst', threshold: 'normal', context: 'unknown' }] as const
  assert.equal(score(missed, 'threshold').fn, 1)
  assert.equal(score(missed, 'threshold').recall, 0)
  assert.equal(score(missed, 'threshold').fpr, null)
  assert.equal(score(missed, 'context').recall, null)
  assert.equal(score(missed, 'context').coverage, 0)
  assert.equal(score([], 'context').coverage, null)
})

test('Simultaneous arrivals share one window; a buffered burst is still labelled positive', () => {
  const [run] = experiment(0, [{ ...a, outageMs: 4500 }]).profiles
  const burst = run.traces[3]
  assert.equal(burst.truth, 'burst')
  assert.equal(burst.windows.length, 1)
  assert.equal(burst.windows[0].count, labConfig.burstSize)
  assert.equal(burst.context, 'unknown')
  assert.equal(run.context.recall, null)
  assert.equal(run.context.unknown, 2)
  assert.equal(run.threshold.fp, 4)
})

test('JSON reproduces the paired workload; seed affects jitter, labels do not', () => {
  const report = experiment(0, [a, b])
  const saved: typeof report = JSON.parse(JSON.stringify(report))
  const configs = saved.profiles.map((p) => p.config)
  assert.deepEqual(experiment(saved.seed, configs), report)
  assert.equal(saved.source, 'synthetic-offline')
  const [left, right] = report.profiles
  const schedule = (p: typeof left) => p.traces.map((t) => t.samples.map((s) => s.generatedAt))
  assert.deepEqual(schedule(left), schedule(right))
  assert.notDeepEqual(experiment(1, [b]).profiles[0].traces, right.traces)
  assert.deepEqual(experiment(0, [{ ...b, label: '5G' }]).profiles[0].traces, right.traces)
  assert.equal(right.traces[0].samples[0].reconnectedAt, b.outageMs)
  assert.equal(left.traces[0].samples[0].receivedAt, a.delayMs)
  assert.ok(right.meanMs > left.meanMs)
  assert.equal(left.p95Ms, 7050)
})
