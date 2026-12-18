import { connect, type MqttClient } from 'mqtt'
import { labConfig } from '../../config/lab'
import type { Scenario } from '../backend/src/dto/contracts'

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

export function send(port: number, job: Job): Promise<'accepted' | 'denied'> {
  const client = connectLocal(port, job.id, job.password)
  return new Promise((resolve, reject) => {
    let finished = false
    let denied = false
    client.on('packetreceive', (packet) => {
      if (packet.cmd === 'suback')
        denied = packet.granted.some((code) => typeof code === 'number' && code >= 128)
      if (packet.cmd === 'puback' || packet.cmd === 'connack') denied = (packet.reasonCode ?? 0) >= 128
    })
    const deadline = setTimeout(() => finish(new Error('MQTT timeout')), 5000)
    function finish(error?: unknown) {
      if (finished) return
      finished = true
      clearTimeout(deadline)
      client.end(true)
      if (denied) resolve('denied')
      else if (error) reject(error)
      else resolve('accepted')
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
  const count = job.scenario === 'burst' ? labConfig.burstSize : 1
  for (let sequence = 1; sequence <= count; sequence++) {
    const payload = { run: job.runId, id: job.id, sequence, battery: 82 - sequence, source: 'synthetic' }
    await client.publishAsync(job.topic, JSON.stringify(payload), { qos: 1, retain: false })
  }
}
