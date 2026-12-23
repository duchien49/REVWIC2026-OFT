import type { DatabaseSync, SQLOutputValue } from 'node:sqlite'
import { randomUUID } from 'node:crypto'
import { labConfig } from '../../../../config/lab'
import type {
  Alert,
  Audit,
  Decision,
  Device,
  Evidence,
  History,
  Overview,
  Result,
  RunRecord,
  RunDetail,
  RunMetrics,
  Scenario,
  Stats,
} from '../dto/contracts'
import { openDatabase, summary } from '../infra/database'
import { LabError } from '../middleware/local'
import { device } from '../schemas/input'
import type { RateMeter } from '../services/policy'

function ownerIsGone(pid: SQLOutputValue): boolean {
  if (pid === null) return true
  if (typeof pid !== 'number' || !Number.isSafeInteger(pid) || pid <= 0) return false
  try {
    // Signal 0 only checks liveness; permissions errors do not prove the owner is dead.
    process.kill(pid, 0)
    return false
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === 'ESRCH'
  }
}

function readDecision(row: Record<string, SQLOutputValue>): Decision {
  return { ...JSON.parse(String(row.value)), id: Number(row.id) }
}

const selectAlerts = `SELECT alerts.*,json_extract(decisions.value,'$.windowStartAt') AS windowStartAt,
  json_extract(decisions.value,'$.flow') AS flow FROM alerts LEFT JOIN decisions ON decisions.id=alerts.id`
const selectRuns = `SELECT runs.*,run_metrics.value AS metrics FROM runs LEFT JOIN run_metrics ON run_metrics.runId=runs.id`

function readRun(row: Record<string, SQLOutputValue>): RunRecord {
  return {
    id: String(row.id),
    startedAt: String(row.startedAt),
    completedAt: row.completedAt as string | null,
    status: row.status as RunRecord['status'],
    scenarios: JSON.parse(String(row.scenarios)) as Scenario[],
    decisionCount: row.decisionCount as number | null,
    failureType: row.failureType as string | null,
    ...(row.snapshot ? { snapshot: JSON.parse(String(row.snapshot)) } : {}),
    ...(row.metrics ? { metrics: JSON.parse(String(row.metrics)) as RunMetrics } : {}),
  }
}

export class Repository {
  private readonly db: DatabaseSync
  private readonly owner = randomUUID()

  constructor(path: string) {
    this.db = openDatabase(path)
    const fleet = this.fleet(30)
    this.transaction(() => {
      this.insertFleet(fleet)
      const pending = this.db
        .prepare(
          `SELECT r.id,o.pid FROM runs r LEFT JOIN run_owners o ON o.runId=r.id WHERE r.status='running'`,
        )
        .all()
      for (const row of pending) if (ownerIsGone(row.pid)) this.interrupt(String(row.id))
    })
  }

  private interrupt(id: string): void {
    this.db
      .prepare(
        `UPDATE runs SET status='interrupted', completedAt=?, failureType='Restart',
      decisionCount=(SELECT count(*) FROM decisions WHERE json_extract(value,'$.runId')=runs.id)
      WHERE id=? AND status='running'`,
      )
      .run(new Date().toISOString(), id)
    this.db.prepare('DELETE FROM run_owners WHERE runId=?').run(id)
  }

  close(): void {
    try {
      this.transaction(() => {
        const pending = this.db.prepare('SELECT runId FROM run_owners WHERE owner=?').all(this.owner)
        for (const row of pending) this.interrupt(String(row.runId))
      })
    } finally {
      this.db.close()
    }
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

  save(events: Decision[], devices: Device[], metrics: RunMetrics, meter: RateMeter): Decision[] {
    const runId = events[0]?.runId
    if (!runId || events.some((e) => e.runId !== runId)) throw new Error('Invalid run batch')
    const insert = this.db.prepare('INSERT INTO decisions(value) VALUES (?)')
    const alert = this.db.prepare('INSERT OR IGNORE INTO alerts VALUES (?,?,?,?,?,0)')
    const link = this.db.prepare(`INSERT INTO alert_evidence(alertId,decisionId)
      SELECT ?,id FROM decisions WHERE device=? AND result='allow' AND json_extract(value,'$.action')='publish'
      AND json_extract(value,'$.runId')=? AND json_extract(value,'$.sequence')=? AND id<=?`)
    return this.transaction(() => {
      this.insertFleet(devices)
      const saved = events.map((event) => {
        const id = Number(insert.run(JSON.stringify(event)).lastInsertRowid)
        if (event.observed > labConfig.threshold) {
          const created = alert.run(id, event.deviceId, event.runId, event.timestamp, event.observed)
          if (created.changes) {
            const refs = meter.evidence(event.deviceId)
            const trigger = refs.at(-1)
            if (
              refs.length !== event.observed ||
              trigger?.runId !== event.runId ||
              trigger.sequence !== event.sequence
            )
              throw new Error('Invalid alert window')
            for (const ref of refs) {
              if (link.run(id, event.deviceId, ref.runId, ref.sequence, id).changes !== 1)
                throw new Error('Incomplete alert evidence')
            }
          }
        }
        return { ...event, id }
      })
      const status = metrics.terminationReason ? 'terminated_early' : 'completed'
      this.finishRun(runId, new Date().toISOString(), status, saved.length, null, metrics)
      return saved
    })
  }

  evidence(id: number): Evidence {
    const alert = this.db.prepare('SELECT deviceId,observed FROM alerts WHERE id=?').get(id)
    if (!alert) throw new LabError(404, 'Không tìm thấy cảnh báo.')
    const rows = this.db
      .prepare(
        `SELECT d.id,d.value FROM alert_evidence e JOIN decisions d ON d.id=e.decisionId
      WHERE e.alertId=? ORDER BY d.id`,
      )
      .all(id)
    if (rows.length)
      return {
        items: rows.map(readDecision),
        total: rows.length,
        exact: rows.length === alert.observed && rows.at(-1)?.id === id,
      }
    // Older databases have no saved associations. Expose candidates, never claim exact evidence.
    const legacy = this.db
      .prepare(
        `SELECT id,value FROM decisions WHERE device=? AND id<=? AND result='allow'
      AND json_extract(value,'$.action')='publish' ORDER BY id DESC LIMIT ?`,
      )
      .all(alert.deviceId, id, alert.observed)
    return { items: legacy.reverse().map(readDecision), total: legacy.length, exact: false }
  }

  beginRun(run: RunRecord): void {
    this.transaction(() => {
      this.db
        .prepare(
          'INSERT INTO runs(id,startedAt,completedAt,status,scenarios,decisionCount,failureType) VALUES (?,?,?,?,?,?,?)',
        )
        .run(
          run.id,
          run.startedAt,
          run.completedAt,
          run.status,
          JSON.stringify(run.scenarios),
          run.decisionCount,
          run.failureType,
        )
      this.db.prepare('INSERT INTO run_owners VALUES (?,?,?)').run(run.id, this.owner, process.pid)
      if (run.snapshot)
        this.db.prepare('INSERT INTO run_inputs VALUES (?,?)').run(run.id, JSON.stringify(run.snapshot))
    })
  }

  finishRun(
    id: string,
    completedAt: string,
    status: 'completed' | 'failed' | 'terminated_early',
    decisionCount: number | null,
    failureType: string | null,
    metrics?: RunMetrics,
  ): void {
    const result = this.db
      .prepare(
        `UPDATE runs SET completedAt=?,status=?,decisionCount=?,failureType=? WHERE id=? AND status='running'
          AND EXISTS(SELECT 1 FROM run_owners o WHERE o.runId=runs.id AND o.owner=?)`,
      )
      .run(completedAt, status, decisionCount, failureType, id, this.owner)
    if (result.changes !== 1) throw new Error('Run is not running')
    this.db.prepare('DELETE FROM run_owners WHERE runId=?').run(id)
    if (metrics) this.db.prepare('INSERT INTO run_metrics VALUES (?,?)').run(id, JSON.stringify(metrics))
  }

  failRun(id: string, failureType: string, metrics?: RunMetrics, events?: Decision[]): void {
    this.transaction(() => {
      this.finishRun(id, new Date().toISOString(), 'failed', null, failureType, metrics)
      if (events?.length) {
        if (events.some((event) => event.runId !== id)) throw new Error('Unexpected diagnostic run')
        this.db.prepare('INSERT INTO failed_exchanges VALUES (?,?)').run(id, JSON.stringify(events))
      }
    })
  }

  runs(offset = 0, limit = -1): RunRecord[] {
    const rows = this.db.prepare(`${selectRuns} ORDER BY runs.rowid DESC LIMIT ? OFFSET ?`).all(limit, offset)
    if (limit !== -1) return rows.map(readRun)
    const inputs = new Map(
      this.db
        .prepare('SELECT * FROM run_inputs')
        .all()
        .map((row) => [row.runId, row.value]),
    )
    return rows.map((row) => readRun({ ...row, snapshot: inputs.get(row.id) ?? null }))
  }

  runPage(offset: number, limit: number): { items: RunRecord[]; total: number } {
    return {
      items: this.runs(offset, limit),
      total: Number(this.db.prepare('SELECT count(*) AS n FROM runs').get()?.n),
    }
  }

  run(id: string): RunRecord {
    const row = this.db.prepare(`${selectRuns} WHERE runs.id=?`).get(id)
    if (!row) throw new LabError(404, 'Không tìm thấy lượt chạy.')
    const snapshot = this.db.prepare('SELECT value FROM run_inputs WHERE runId=?').get(id)?.value ?? null
    return readRun({ ...row, snapshot })
  }

  detail(id: string): RunDetail {
    const failure = this.db.prepare('SELECT events FROM failed_exchanges WHERE runId=?').get(id)
    return {
      run: this.run(id),
      ...(failure ? { diagnostics: JSON.parse(String(failure.events)) } : {}),
      items: this.db
        .prepare(`SELECT id,value FROM decisions WHERE json_extract(value,'$.runId')=? ORDER BY id`)
        .all(id)
        .map(readDecision),
    }
  }

  history(
    offset: number,
    result: Result | 'all',
    search: string,
    action = 'all',
    limit = 20,
    exactDevice = '',
    runId = '',
    from = '',
    to = '',
  ): History {
    const where = ` WHERE (?='all' OR result=?) AND (?='all' OR json_extract(value,'$.action')=?)
      AND (?='' OR device=?) AND (?='' OR json_extract(value,'$.runId')=?)
      AND (?='' OR json_extract(value,'$.timestamp')>=?) AND (?='' OR json_extract(value,'$.timestamp')<=?)
      AND instr(lower(device||' '||json_extract(value,'$.topic')||' '||json_extract(value,'$.reason')||' '||json_extract(value,'$.runId')),lower(?))>0`
    const params = [
      result,
      result,
      action,
      action,
      exactDevice,
      exactDevice,
      runId,
      runId,
      from,
      from,
      to,
      to,
      search,
    ]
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
    const select = resource === 'alerts' ? selectAlerts + where : `SELECT * FROM ${table}${where}`
    const order = resource === 'alerts' ? ' ORDER BY alerts.id DESC' : ' ORDER BY id DESC'
    const rows = this.db.prepare(`${select}${order} LIMIT ? OFFSET ?`).all(...params, limit, offset)
    const count = this.db.prepare(`SELECT count(*) AS n FROM ${table}${where}`).get(...params)
    const items =
      resource === 'alerts'
        ? rows.map((row) => ({
            ...row,
            ruleId: 'publish_rate_window',
            acknowledged: Boolean(row.acknowledged),
          }))
        : rows
    return { items, total: Number(count?.n) }
  }

  overview(full = false): Overview {
    const alerts = this.db
      .prepare(selectAlerts + ' ORDER BY alerts.acknowledged,alerts.id DESC LIMIT ?')
      .all(full ? -1 : 100)
    return {
      devices: this.devices(),
      decisions: this.db
        .prepare('SELECT id,value FROM decisions ORDER BY id DESC LIMIT ?')
        .all(full ? -1 : 40)
        .map(readDecision),
      alerts: alerts.map(
        (row) =>
          ({
            ...row,
            ruleId: 'publish_rate_window',
            acknowledged: Boolean(row.acknowledged),
          }) as unknown as Alert,
      ),
      audit: this.db
        .prepare('SELECT * FROM audit ORDER BY id DESC LIMIT ?')
        .all(full ? -1 : 100) as unknown as Audit[],
      stats: this.db.prepare(summary).get() as unknown as Stats,
    }
  }

  export(): Overview & {
    source: string
    baseline: string
    config: typeof labConfig
    manifest: Record<string, string | number>
    runs: RunRecord[]
    failedExchanges: { runId: string; events: Decision[] }[]
    alertEvidence: { alertId: number; decisionId: number }[]
  } {
    return {
      source: 'Synthetic • localhost TCP • Aedes 2.1.0 • MQTT 5 QoS 1',
      baseline: 'Shadow static ACL, not a second broker run',
      config: labConfig,
      manifest: {
        generatedAt: new Date().toISOString(),
        applicationVersion: process.env.npm_package_version ?? '0.1.0',
        revision: process.env.CELLGUARD_REVISION ?? 'not-supplied',
        node: process.version,
        platform: process.platform,
        architecture: process.arch,
        environment: 'synthetic-loopback',
        broker: 'Aedes 2.1.0; temporary localhost listener',
        mqtt: 'MQTT 5.0; QoS 1',
        runCount: Number(this.db.prepare('SELECT count(*) AS n FROM runs').get()?.n ?? 0),
        decisionCount: Number(this.db.prepare('SELECT count(*) AS n FROM decisions').get()?.n ?? 0),
      },
      runs: this.runs(),
      failedExchanges: this.db
        .prepare('SELECT runId,events FROM failed_exchanges ORDER BY rowid')
        .all()
        .map((row) => ({ runId: String(row.runId), events: JSON.parse(String(row.events)) })),
      alertEvidence: this.db
        .prepare('SELECT alertId,decisionId FROM alert_evidence ORDER BY alertId,decisionId')
        .all()
        .map((row) => ({ alertId: Number(row.alertId), decisionId: Number(row.decisionId) })),
      ...this.overview(true),
    }
  }
}
