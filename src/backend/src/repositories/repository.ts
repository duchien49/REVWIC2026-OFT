import type { DatabaseSync, SQLOutputValue } from 'node:sqlite'
import { labConfig } from '../../../../config/lab'
import type { Alert, Audit, Decision, Device, History, Overview, Result, Stats } from '../dto/contracts'
import { openDatabase, summary } from '../infra/database'
import { LabError } from '../middleware/local'
import { device } from '../schemas/input'

function readDecision(row: Record<string, SQLOutputValue>): Decision {
  return { ...JSON.parse(String(row.value)), id: Number(row.id) }
}

export class Repository {
  private readonly db: DatabaseSync

  constructor(path: string) {
    this.db = openDatabase(path)
    const fleet = this.fleet(30)
    this.transaction(() => this.insertFleet(fleet))
  }

  close(): void {
    this.db.close()
  }

  private transaction<T>(work: () => T): T {
    this.db.exec('BEGIN IMMEDIATE')
    try {
      const value = work()
      this.db.exec('COMMIT')
      return value
    } catch (error) {
      this.db.exec('ROLLBACK')
      throw error
    }
  }

  devices(): Device[] {
    return this.db
      .prepare('SELECT value FROM devices ORDER BY rowid')
      .all()
      .map((row) => device.parse(JSON.parse(String(row.value))))
  }

  fleet(size: number): Device[] {
    const existing = new Map(this.devices().map((d) => [d.id, d]))
    const zones = ['A', 'B', 'C'] as const
    const ids = Array.from({ length: size }, (_, i) => `AGV-${String(i + 1).padStart(2, '0')}`)
    return ids.map(
      (id, i) =>
        existing.get(id) ?? {
          id,
          kind: 'AGV',
          zone: zones[i % 3],
          publish: true,
          status: 'active',
          version: 1,
        },
    )
  }

  private insertFleet(devices: Device[]): void {
    const insert = this.db.prepare('INSERT OR IGNORE INTO devices VALUES (?,?)')
    for (const d of devices) insert.run(d.id, JSON.stringify(d))
  }

  checkStorage(): void {
    this.db.prepare('SELECT id FROM devices LIMIT 1').get()
  }

  private audit(id: string, before: string, after: string): void {
    this.db
      .prepare('INSERT INTO audit VALUES(NULL,?,?,?,?,?)')
      .run(new Date().toISOString(), id, 'local-operator', before, after)
  }

  change(next: Device, prior?: Device): void {
    this.transaction(() => {
      const value = JSON.stringify(next)
      const previous = prior ? JSON.stringify(prior) : ''
      const result = prior
        ? this.db
            .prepare("UPDATE devices SET value=? WHERE id=? AND json_extract(value,'$.version')=?")
            .run(value, next.id, prior.version)
        : this.db.prepare('INSERT OR IGNORE INTO devices VALUES (?,?)').run(next.id, value)
      if (!result.changes) throw new LabError(409, 'Mã đã sử dụng hoặc trạng thái đã thay đổi.')
      this.audit(next.id, previous, value)
    })
  }

  acknowledge(id: number): void {
    this.transaction(() => {
      const row = this.db
        .prepare('UPDATE alerts SET acknowledged=1 WHERE id=? AND acknowledged=0 RETURNING deviceId')
        .get(id)
      if (!row) throw new LabError(404, 'Không tìm thấy cảnh báo đang mở.')
      this.audit(String(row.deviceId), `Cảnh báo #${id}`, 'Đã xác nhận')
    })
  }

  save(events: Decision[], devices: Device[] = []): Decision[] {
    const insert = this.db.prepare('INSERT INTO decisions(value) VALUES (?)')
    const alert = this.db.prepare('INSERT OR IGNORE INTO alerts VALUES (?,?,?,?,?,0)')
    return this.transaction(() => {
      this.insertFleet(devices)
      return events.map((event) => {
        const id = Number(insert.run(JSON.stringify(event)).lastInsertRowid)
        if (event.observed > labConfig.threshold) {
          alert.run(id, event.deviceId, event.runId, event.timestamp, event.observed)
        }
        return { ...event, id }
      })
    })
  }

  history(
    offset: number,
    result: Result | 'all',
    search: string,
    action = 'all',
    limit = 20,
    exactDevice = '',
    runId = '',
  ): History {
    const where = ` WHERE (?='all' OR result=?) AND (?='all' OR json_extract(value,'$.action')=?)
      AND (?='' OR device=?) AND (?='' OR json_extract(value,'$.runId')=?)
      AND instr(lower(device||' '||json_extract(value,'$.topic')||' '||json_extract(value,'$.reason')||' '||json_extract(value,'$.runId')),lower(?))>0`
    const params = [result, result, action, action, exactDevice, exactDevice, runId, runId, search]
    const rows = this.db
      .prepare('SELECT id,value FROM decisions' + where + ' ORDER BY id DESC LIMIT ? OFFSET ?')
      .all(...params, limit, offset)
    const total = this.db.prepare('SELECT count(*) AS n FROM decisions' + where).get(...params)
    return { items: rows.map(readDecision), total: Number(total?.n) }
  }

  records(resource: 'alerts' | 'audit', offset: number, limit: number, filter: string, search: string) {
    const where =
      ` WHERE instr(deviceId,upper(?))>0` + (resource === 'alerts' ? ` AND (?='all' OR acknowledged=?)` : '')
    const params = resource === 'alerts' ? [search, filter, Number(filter === 'closed')] : [search]
    const table = resource === 'alerts' ? 'alerts' : 'audit'
    const rows = this.db
      .prepare(`SELECT * FROM ${table}${where} ORDER BY id DESC LIMIT ? OFFSET ?`)
      .all(...params, limit, offset)
    const count = this.db.prepare(`SELECT count(*) AS n FROM ${table}${where}`).get(...params)
    const items =
      resource === 'alerts' ? rows.map((row) => ({ ...row, acknowledged: Boolean(row.acknowledged) })) : rows
    return { items, total: Number(count?.n) }
  }

  overview(full = false): Overview {
    const alerts = this.db
      .prepare('SELECT * FROM alerts ORDER BY acknowledged,id DESC LIMIT ?')
      .all(full ? -1 : 100)
    return {
      devices: this.devices(),
      decisions: this.db
        .prepare('SELECT id,value FROM decisions ORDER BY id DESC LIMIT ?')
        .all(full ? -1 : 40)
        .map(readDecision),
      alerts: alerts.map((row) => ({ ...row, acknowledged: Boolean(row.acknowledged) }) as unknown as Alert),
      audit: this.db
        .prepare('SELECT * FROM audit ORDER BY id DESC LIMIT ?')
        .all(full ? -1 : 100) as unknown as Audit[],
      stats: this.db.prepare(summary).get() as unknown as Stats,
    }
  }

  export(): Overview & { source: string; baseline: string; config: typeof labConfig } {
    return {
      source: 'Synthetic • localhost TCP • Aedes 2.1.0 • MQTT 5 QoS 1',
      baseline: 'Shadow static ACL, not a second broker run',
      config: labConfig,
      ...this.overview(true),
    }
  }
}
