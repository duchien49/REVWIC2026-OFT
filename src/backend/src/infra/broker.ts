import { Aedes, type AedesOptions } from 'aedes'
import { once } from 'node:events'
import { createServer, type Socket } from 'node:net'
import { randomBytes, timingSafeEqual } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'
import { z } from 'zod'
import { connectLocal, messageCount, send, type Job } from '../../../client/simulator'
import {
  topicFor,
  type Action,
  type Decision,
  type Device,
  type Result,
  type RunMetrics,
  type Scenario,
} from '../dto/contracts'
import { evaluate, RateMeter, staticAcl } from '../services/policy'
import { DeliveryLedger, summarize, verified } from '../services/verification'

const observerId = 'lab-observer'
const key = () => randomBytes(24).toString('hex')

const payloadSchema = z.object({
  run: z.string(),
  id: z.string(),
  sequence: z.int().positive(),
  generatedAt: z.int().nonnegative(),
  historical: z.boolean(),
})
type Telemetry = z.infer<typeof payloadSchema>

function decode(payload: Buffer | string): Telemetry | undefined {
  try {
    return payloadSchema.safeParse(JSON.parse(payload.toString())).data
  } catch {
    return undefined
  }
}

export interface Exchange {
  events: Decision[]
  metrics: RunMetrics
}

interface Trial {
  job: Job
  device?: Device
  credential: string
  connectLabel: Result
  topicLabel: Result
  decisions: Decision[]
  timeline?: Decision[]
}

export function prepare(device: Device, scenario: Scenario, runId: string): Trial {
  const credential = key()
  const unknown = scenario === 'unknown'
  const invalid = scenario === 'invalid'
  const identityMismatch = scenario === 'identity_mismatch'
  const protocolRejected = scenario === 'protocol_rejected'
  const topic = scenario === 'wrong_topic' ? `plant/zone-x/${device.id}/telemetry` : topicFor(device)
  return {
    job: {
      id: unknown ? 'UNREGISTERED' : device.id,
      password: invalid ? key() : credential,
      ...(identityMismatch ? { username: `${device.id}-other` } : {}),
      ...(protocolRejected ? { protocolVersion: 4 as const } : {}),
      scenario,
      topic,
      runId,
    },
    device: unknown ? undefined : device,
    credential,
    decisions: [],
    connectLabel:
      unknown || invalid || identityMismatch || protocolRejected || device.status !== 'active'
        ? 'deny'
        : 'allow',
    topicLabel:
      device.status === 'active' && device.publish && ['normal', 'burst', 'recovery'].includes(scenario)
        ? 'allow'
        : 'deny',
  }
}

function matches(password: Readonly<Buffer> | undefined, secret: string): boolean {
  return !!password && password.length === secret.length && timingSafeEqual(password, Buffer.from(secret))
}

function decide(
  t: Trial,
  meter: RateMeter,
  valid: boolean,
  action: Action,
  topic = '',
  data?: Telemetry,
  reasonOverride?: Decision['reason'],
): boolean {
  const start = performance.now()
  const reason = reasonOverride ?? evaluate(t.device, valid, action, topic)
  const allowed = reason === 'authenticated' || reason === 'topic_allowed'
  const latencyMs = performance.now() - start
  const aclStart = performance.now()
  const baseline = staticAcl(t.device, valid, action, topic)
  const baselineMs = performance.now() - aclStart
  const receivedAt = Date.now()
  const timestamp = new Date(receivedAt).toISOString()
  const sample = data && {
    generatedAt: data.generatedAt,
    receivedAt,
    historical: data.historical,
    ...(t.job.scenario === 'recovery' ? { reconnectedAt: Date.parse(t.decisions[0].timestamp) } : {}),
  }
  const observation =
    allowed && sample && data
      ? meter.record(t.job.id, performance.now(), timestamp, sample, {
          runId: t.job.runId,
          sequence: data.sequence,
        })
      : undefined
  const event: Decision = {
    id: 0,
    deviceId: t.job.id,
    scenario: t.job.scenario,
    action,
    topic,
    runId: t.job.runId,
    timestamp,
    version: t.device?.version ?? 0,
    latencyMs,
    result: allowed ? 'allow' : 'deny',
    reason,
    observed: observation?.observed ?? 0,
    ...(observation ? { windowStartAt: observation.windowStartAt, flow: observation.flow } : {}),
    ...(data ? { sequence: data.sequence, sample } : {}),
    delivered: false,
    expected: action === 'connect' ? t.connectLabel : t.topicLabel,
    baseline,
    baselineMs,
  }
  t.decisions.push(event)
  t.timeline?.push(event)
  return allowed
}

function enforcement(trials: Trial[], meter: RateMeter, observerKey: string): AedesOptions {
  const byId = new Map(trials.map((t) => [t.job.id, t]))
  const protocolRejected = new WeakSet<object>()
  return {
    connectTimeout: 3000,
    maximumPacketSize: 2048,
    maxSubscriptions: 1,
    preConnect(client, packet, done) {
      const allowed = packet.protocolVersion === 5 && !!packet.clean && !packet.will
      if (!allowed) protocolRejected.add(client)
      // Aedes closes without a CONNACK when preConnect returns false. Defer a
      // known trial's denial to authenticate so the decision can be correlated
      // with the broker's MQTT rejection response.
      done(null, true)
    },
    authenticate(client, username, password, done) {
      if (client.id === observerId)
        return done(null, client.id === username && matches(password, observerKey))
      const t = byId.get(client.id)
      if (!t) return done(null, false)
      if (protocolRejected.has(client)) {
        return done(null, decide(t, meter, false, 'connect', '', undefined, 'protocol_rejected'))
      }
      if (client.id !== username) {
        return done(null, decide(t, meter, false, 'connect', '', undefined, 'identity_mismatch'))
      }
      done(null, decide(t, meter, matches(password, t.credential), 'connect'))
    },
    authorizePublish(client, packet, done) {
      const t = client && byId.get(client.id)
      const data = decode(packet.payload)
      const allowed =
        t &&
        data &&
        data.id === t.job.id &&
        data.run === t.job.runId &&
        data.sequence === t.decisions.length &&
        !packet.retain &&
        packet.qos === 1 &&
        decide(t, meter, true, 'publish', packet.topic, data)
      done(allowed ? null : new Error('Not authorized'))
    },
    authorizeSubscribe(client, sub, done) {
      if (client.id === observerId && sub.topic === 'plant/#') return done(null, sub)
      const t = byId.get(client.id)
      const allowed = t && decide(t, meter, true, 'subscribe', sub.topic)
      done(null, allowed ? sub : null)
    },
    authorizeForward(client, packet) {
      return client.id === observerId && packet.topic.startsWith('plant/') ? packet : null
    },
  }
}

async function transmit(port: number, trials: Trial[]): Promise<void> {
  const outcomes = await Promise.allSettled(trials.map((t) => send(port, t.job)))
  outcomes.forEach((result, index) => {
    const { decisions, job } = trials[index]
    const last = decisions.at(-1)
    if (!last) throw new Error('Missing broker decision')
    if (result.status === 'rejected') throw result.reason
    if (result.value.length !== decisions.length) throw new Error('Missing MQTT ACK')
    decisions.forEach((decision, i) => {
      decision.ack = result.value[i]
    })
    if (last.result === 'deny') return
    if (decisions.length !== Math.max(2, messageCount(job.scenario) + 1)) {
      throw new Error('Incomplete MQTT exchange')
    }
  })
}

async function observe(port: number, trials: Trial[], secret: string): Promise<Exchange> {
  const receiver = connectLocal(port, observerId, secret)
  const received = new DeliveryLedger()
  let failed = false
  const timeout = setTimeout(() => receiver.end(true), 10000)
  receiver.on('error', () => {
    failed = true
  })
  receiver.on('message', (topic, data) => {
    const packet = decode(data)
    if (!packet || packet.run !== trials[0].job.runId) failed = true
    else received.observe(packet.id, topic, packet.sequence)
  })
  try {
    await new Promise<void>((resolve, reject) => {
      receiver.once('connect', () => resolve())
      receiver.once('error', reject)
      receiver.once('close', () => reject(new Error('Observer connection lost')))
    })
    const grants = await Promise.race([
      receiver.subscribeAsync('plant/#', { qos: 1 }),
      new Promise<never>((_, reject) => receiver.once('close', () => reject(new Error('MQTT closed')))),
    ])
    if (grants[0]?.qos !== 1) throw new Error('Observer subscription refused')
    const events: Decision[] = []
    for (const trial of trials) trial.timeline = events
    await transmit(port, trials)
    const expected = events.filter((d) => d.reason === 'topic_allowed').length
    const deadline = performance.now() + 2000
    while (received.uniqueDelivered < expected && performance.now() < deadline) await delay(10)
    await delay(60)
    if (failed || !receiver.connected) throw new Error('Observer disconnected or invalid delivery')
    for (const event of events) {
      event.receipts = event.sequence ? received.count(event.deviceId, event.topic, event.sequence) : 0
      event.delivered = event.receipts > 0
      event.verified = verified(event)
    }
    const planned = trials.reduce(
      (sum, t) => sum + (t.connectLabel === 'allow' ? messageCount(t.job.scenario) : 0),
      0,
    )
    const metrics = summarize(events, received, planned)
    if (events.filter((e) => e.delivered).length !== received.uniqueDelivered) metrics.verificationErrors++
    return { events, metrics }
  } finally {
    clearTimeout(timeout)
    receiver.end(true)
  }
}

// Each demonstration owns its TCP listener. No broker survives a request or a Next.js hot reload.
export async function exchange(trials: Trial[], meter: RateMeter): Promise<Exchange> {
  const secret = key()
  const broker = await Aedes.createBroker(enforcement(trials, meter, secret))
  const sockets = new Set<Socket>()
  const server = createServer((socket) => {
    sockets.add(socket)
    socket.once('close', () => sockets.delete(socket))
    broker.handle(socket)
  })
  try {
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const address = server.address()
    if (!address || typeof address === 'string') throw new Error('Missing MQTT listener')
    return await observe(address.port, trials, secret)
  } finally {
    server.close()
    for (const socket of sockets) socket.destroy()
    await new Promise<void>((resolve) => broker.close(resolve))
  }
}
