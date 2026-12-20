import { Aedes, type AedesOptions } from 'aedes'
import { once } from 'node:events'
import { createServer, type Socket } from 'node:net'
import { randomBytes, timingSafeEqual } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'
import { connectLocal, send, type Job } from '../../../client/simulator'
import {
  topicFor,
  type Action,
  type Decision,
  type Device,
  type Result,
  type Scenario,
} from '../dto/contracts'
import { evaluate, RateMeter, staticAcl } from '../services/policy'
import { labConfig } from '../../../../config/lab'

const observerId = 'lab-observer'
const key = () => randomBytes(24).toString('hex')

interface Trial {
  job: Job
  device?: Device
  credential: string
  connectLabel: Result
  topicLabel: Result
  decisions: Decision[]
}

export function prepare(device: Device, scenario: Scenario, runId: string): Trial {
  const credential = key()
  const unknown = scenario === 'unknown'
  const invalid = scenario === 'invalid'
  const topic = scenario === 'wrong_topic' ? `plant/zone-x/${device.id}/telemetry` : topicFor(device)
  return {
    job: {
      id: unknown ? 'UNREGISTERED' : device.id,
      password: invalid ? key() : credential,
      scenario,
      topic,
      runId,
    },
    device: unknown ? undefined : device,
    credential,
    decisions: [],
    connectLabel: unknown || invalid || device.status !== 'active' ? 'deny' : 'allow',
    topicLabel: device.publish && (scenario === 'normal' || scenario === 'burst') ? 'allow' : 'deny',
  }
}

function matches(password: Readonly<Buffer> | undefined, secret: string): boolean {
  return !!password && password.length === secret.length && timingSafeEqual(password, Buffer.from(secret))
}

function decide(t: Trial, meter: RateMeter, valid: boolean, action: Action, topic = ''): boolean {
  const start = performance.now()
  const reason = evaluate(t.device, valid, action, topic)
  const allowed = reason === 'authenticated' || reason === 'topic_allowed'
  const latencyMs = performance.now() - start
  const timestamp = new Date().toISOString()
  const observation = allowed && action === 'publish'
    ? meter.record(t.job.id, performance.now(), timestamp)
    : undefined
  t.decisions.push({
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
    ...(observation ? { windowStartAt: observation.windowStartAt } : {}),
    delivered: false,
    expected: action === 'connect' ? t.connectLabel : t.topicLabel,
    baseline: staticAcl(t.device, valid, action, topic),
  })
  return allowed
}

function enforcement(trials: Trial[], meter: RateMeter, observerKey: string): AedesOptions {
  const byId = new Map(trials.map((t) => [t.job.id, t]))
  return {
    connectTimeout: 3000,
    maximumPacketSize: 2048,
    maxSubscriptions: 1,
    preConnect(_client, packet, done) {
      done(null, packet.protocolVersion === 5 && !!packet.clean && !packet.will)
    },
    authenticate(client, username, password, done) {
      if (client.id !== username) return done(null, false)
      if (client.id === observerId) return done(null, matches(password, observerKey))
      const t = byId.get(client.id)
      if (!t || !matches(password, t.job.password)) return done(null, false)
      done(null, decide(t, meter, matches(password, t.credential), 'connect'))
    },
    authorizePublish(client, packet, done) {
      const t = client && byId.get(client.id)
      const allowed =
        t && !packet.retain && packet.qos === 1 && decide(t, meter, true, 'publish', packet.topic)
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
    if ((last.result === 'deny') !== (result.value === 'denied')) throw new Error('Broker ACK mismatch')
    if (last.result === 'deny') return
    if (decisions.length !== (job.scenario === 'burst' ? labConfig.burstSize + 1 : 2)) {
      throw new Error('Incomplete MQTT exchange')
    }
  })
}

async function observe(port: number, trials: Trial[], secret: string): Promise<Decision[]> {
  const receiver = connectLocal(port, observerId, secret)
  const received = new Set<string>()
  let failed = false
  const timeout = setTimeout(() => receiver.end(true), 10000)
  receiver.on('error', () => {
    failed = true
  })
  receiver.on('message', (topic, data) => {
    try {
      const { run, id, sequence } = JSON.parse(data.toString())
      received.add(`${run}:${id}:${sequence}:${topic}`)
    } catch {
      failed = true
    }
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
    await transmit(port, trials)
    const events = trials.flatMap((t) => t.decisions).sort((a, b) => a.timestamp.localeCompare(b.timestamp))
    const expected = events.filter((d) => d.reason === 'topic_allowed').length
    const deadline = Date.now() + 2000
    while (received.size < expected && Date.now() < deadline) await delay(10)
    if (events.some((d) => d.result === 'deny')) await delay(60)
    if (failed || !receiver.connected || received.size !== expected) throw new Error('Delivery mismatch')
    const sequences = new Map<string, number>()
    return events.map((d) => {
      if (d.action !== 'publish') return d
      const sequence = (sequences.get(d.deviceId) ?? 0) + 1
      sequences.set(d.deviceId, sequence)
      const delivered = received.has(`${d.runId}:${d.deviceId}:${sequence}:${d.topic}`)
      if (delivered !== (d.result === 'allow')) throw new Error('Missing telemetry evidence')
      return { ...d, delivered }
    })
  } finally {
    clearTimeout(timeout)
    receiver.end(true)
  }
}

// Each demonstration owns its TCP listener. No broker survives a request or a Next.js hot reload.
export async function exchange(trials: Trial[], meter: RateMeter): Promise<Decision[]> {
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
