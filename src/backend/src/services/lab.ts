import { randomUUID } from 'node:crypto'
import { labConfig } from '../../../../config/lab'
import { messageCount } from '../../../client/simulator'
import type { Decision, Device, Operation, ResponseData, Scenario } from '../dto/contracts'
import { exchange, prepare, type Exchange } from '../infra/broker'
import { LabError } from '../middleware/local'
import type { Repository } from '../repositories/repository'
import { RateMeter } from './policy'

export class Lab {
  private busy = false
  private meter = new RateMeter()

  constructor(
    readonly store: Repository,
    private readonly performExchange: typeof exchange = exchange,
  ) {}

  health() {
    this.store.checkStorage()
    return {
      storage: 'ok',
      api: 'ok',
      broker: this.busy ? 'busy' : 'on-demand',
      environment: 'synthetic-loopback',
    }
  }

  async execute(command: Operation): Promise<ResponseData> {
    if (this.busy) throw new LabError(409, 'Lab đang chạy một lượt khác. Vui lòng thử lại.')
    this.busy = true
    try {
      const events = await this.perform(command)
      return {
        events,
        overview: this.store.overview(),
        run: events.length ? this.store.run(events[0].runId) : undefined,
      }
    } finally {
      this.busy = false
    }
  }

  private async perform(command: Operation): Promise<Decision[]> {
    switch (command.type) {
      case 'bootstrap': {
        if (this.store.overview().decisions.length) return []
        const demos: Scenario[] = ['burst', 'wrong_topic', 'invalid', 'unknown', 'subscribe']
        const devices = this.store.fleet(30).reverse()
        return this.simulate(devices.map((d) => [d, demos[Number(d.id.slice(4)) - 2] ?? 'normal']))
      }
      case 'fleet':
        return this.simulate(this.store.fleet(command.size).map((d) => [d, 'normal']))
      case 'register': {
        const { id, kind, zone } = command
        if (/^AGV-\d+$/.test(id) && Number(id.slice(4)) <= 100) {
          throw new LabError(409, 'Mã AGV-01 đến AGV-100 dành cho đội xe mẫu.')
        }
        this.store.change({ id, kind, zone, status: 'active', publish: true, version: 1 })
        return []
      }
      case 'ack':
        this.store.acknowledge(command.id)
        return []
      default: {
        const device = this.store.devices().find((d) => d.id === command.deviceId)
        if (!device) throw new LabError(404, 'Thiết bị không tồn tại.')
        if (command.type === 'run') return this.simulate([[device, command.scenario]])
        if (device.version !== command.version)
          throw new LabError(409, 'Đã có thay đổi mới. Hãy tải lại thiết bị.')
        if (
          command.type === 'status' ? command.status === device.status : command.publish === device.publish
        ) {
          throw new LabError(409, 'Thiết bị đã ở trạng thái này.')
        }
        const patch = command.type === 'status' ? { status: command.status } : { publish: command.publish }
        this.store.change({ ...device, ...patch, version: device.version + 1 }, device)
        return []
      }
    }
  }

  private async simulate(inputs: [Device, Scenario][]): Promise<Decision[]> {
    const runId = randomUUID().slice(0, 12)
    const trials = inputs.map(([device, scenario]) => prepare(device, scenario, runId))
    this.store.beginRun({
      id: runId,
      startedAt: new Date().toISOString(),
      completedAt: null,
      status: 'running',
      scenarios: inputs.map(([, scenario]) => scenario),
      decisionCount: 0,
      failureType: null,
      snapshot: {
        source: 'synthetic-loopback',
        revision: process.env.CELLGUARD_REVISION ?? 'not-supplied',
        threshold: labConfig.threshold,
        windowMs: labConfig.windowMs,
        broker: 'Aedes 2.1.0',
        mqtt: '5.0 / QoS 1',
        devices: trials.map((t) => ({
          deviceId: t.job.id,
          scenario: t.job.scenario,
          policy: t.device,
          expectedConnect: t.connectLabel,
          expectedTopic: t.topicLabel,
          plannedMessages: t.connectLabel === 'allow' ? messageCount(t.job.scenario) : 0,
        })),
      },
    })
    let rejected: Exchange | undefined
    try {
      const meter = this.meter.fork()
      const { events: decisions, metrics } = await this.performExchange(trials, meter)
      if (metrics.verificationErrors) {
        rejected = { events: decisions, metrics }
        throw new LabError(
          503,
          `Lượt ${runId} không khớp chính sách, ACK hoặc giao nhận. Kiểm tra nhật ký lượt chạy.`,
        )
      }
      const events = this.store.save(
        decisions,
        inputs.map(([device]) => device),
        metrics,
        meter,
      )
      this.meter = meter
      return events
    } catch (error) {
      this.store.failRun(
        runId,
        rejected ? 'VerificationMismatch' : error instanceof Error ? error.name : 'UnknownError',
        rejected?.metrics,
        rejected?.events,
      )
      throw error
    }
  }
}
