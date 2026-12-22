import { connect, type MqttClient } from 'mqtt'
import { labConfig } from '../../config/lab'
import type { Acknowledgment, Scenario } from '../backend/src/dto/contracts'

export interface Job {
  id: string
  password: string
  scenario: Scenario
  topic: string
  runId: string
}

export function connectLocal(port: number, id: string, password: string): MqttClient {
  return connect(`mqtt://127.0.0.1:${port}`, {
    clientId: id,
    username: id,
    password,
    protocolVersion: 5,
    clean: true,
    connectTimeout: 3000,
    reconnectPeriod: 0,
    resubscribe: false,
  })
}

export function messageCount(scenario: Scenario): number {
  if (scenario === 'burst' || scenario === 'recovery') return labConfig.burstSize
  return scenario === 'subscribe' || scenario === 'invalid' || scenario === 'unknown' ? 0 : 1
}

export function send(port: number, job: Job): Promise<Acknowledgment[]> {
  const client = connectLocal(port, job.id, job.password)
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
          code: packet.reasonCode ?? 0,
          timestamp,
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
      if (error && (acks.at(-1)?.code ?? 0) < 128) reject(error)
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
