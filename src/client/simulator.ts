import { connect, type MqttClient } from 'mqtt'
import { labConfig } from '../../config/lab'
import type { Acknowledgment, Scenario } from '../backend/src/dto/contracts'

export interface Job {
  id: string
  password: string
  username?: string
  protocolVersion?: 3 | 4 | 5
  scenario: Scenario
  topic: string
  runId: string
}

export function connectLocal(
  port: number,
  id: string,
  password: string,
  username = id,
  protocolVersion: 3 | 4 | 5 = 5,
): MqttClient {
  return connect(`mqtt://127.0.0.1:${port}`, {
    clientId: id,
    username,
    password,
    protocolVersion,
    clean: true,
    connectTimeout: 3000,
    reconnectPeriod: 0,
    resubscribe: false,
  })
}

export function messageCount(scenario: Scenario): number {
  if (scenario === 'burst' || scenario === 'recovery') return labConfig.burstSize
  return ['subscribe', 'invalid', 'unknown', 'identity_mismatch', 'protocol_rejected'].includes(scenario)
    ? 0
    : 1
}

export function send(port: number, job: Job): Promise<Acknowledgment[]> {
  const client = connectLocal(port, job.id, job.password, job.username, job.protocolVersion)
  return new Promise((resolve, reject) => {
    let finished = false
    const acks: Acknowledgment[] = []
    client.on('packetreceive', (packet) => {
      const timestamp = new Date().toISOString()
      if (packet.cmd === 'suback') {
        const code = packet.granted[0]
        if (typeof code === 'number')
          acks.push({ type: 'suback', code, timestamp, packetId: packet.messageId })
      } else if (packet.cmd === 'puback' || packet.cmd === 'connack') {
        acks.push({
          type: packet.cmd,
          code:
            packet.reasonCode ??
            ('returnCode' in packet && typeof packet.returnCode === 'number' ? packet.returnCode : 0),
          timestamp,
          ...(packet.cmd === 'connack' ? { protocolVersion: job.protocolVersion ?? 5 } : {}),
          ...(packet.cmd === 'puback' ? { packetId: packet.messageId } : {}),
        })
      }
    })
    const deadline = setTimeout(() => finish(new Error('MQTT timeout')), 5000)
    function finish(error?: unknown) {
      if (finished) return
      finished = true
      clearTimeout(deadline)
      client.end(true)
      const ack = acks.at(-1)
      const accepted = ack
        ? ack.type === 'connack' && ack.protocolVersion !== undefined && ack.protocolVersion < 5
          ? ack.code === 0
          : ack.code < 128
        : false
      if (error && (ack ? accepted : true)) reject(error)
      else resolve(acks)
    }
    client.on('error', finish)
    client.once('close', () => finish(new Error('MQTT disconnected')))
    client.once('connect', () => transmit(client, job).then(() => finish(), finish))
  })
}

async function transmit(client: MqttClient, job: Job): Promise<void> {
  if (job.scenario === 'subscribe') {
    await client.subscribeAsync('plant/#', { qos: 1 })
    return
  }
  const count = messageCount(job.scenario)
  const historical = job.scenario === 'recovery'
  const connectedAt = Date.now()
  for (let sequence = 1; sequence <= count; sequence++) {
    const generatedAt = historical ? connectedAt - (count - sequence + 1) * 1000 : Date.now()
    const payload = {
      run: job.runId,
      id: job.id,
      sequence,
      battery: 82 - sequence,
      source: 'synthetic',
      generatedAt,
      historical,
    }
    await client.publishAsync(job.topic, JSON.stringify(payload), { qos: 1, retain: false })
  }
}
