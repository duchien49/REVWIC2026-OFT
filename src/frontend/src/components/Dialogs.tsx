import { useEffect, useRef, useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import {
  topicFor,
  type Alert,
  type Decision,
  type Device,
  type Overview,
  type Evidence as EvidencePage,
} from '../../../backend/src/dto/contracts'
import { Replay, RunSummary, RunView, VerdictTrace } from './Trace'
import { PolicyPreview } from './PolicyPreview'
import { reasonExplanation, reasons, scenarioLabels, stateLabel } from '../entities/labels'
import type { Actions, Dialog } from '../types/ui'
import { Verdict } from './Decisions'
import { PlantMap } from './Map'
import { api } from '../services/api'
import { labConfig } from '../../../../config/lab'

interface Props extends Actions {
  current: Dialog
  close: () => void
  select: (id: string) => void
  data: Overview
  error: string
}

function EventInfo({ events }: { events: Decision[] }) {
  const d = events.at(-1)!
  const fleet = new Set(events.map((item) => item.deviceId)).size
  const denied = events.filter((item) => item.result === 'deny').length
  const delivered = events.filter((item) => item.delivered).length
  return (
    <>
      <h2 id="dialog-title">
        {fleet > 1 ? `Kết quả · ${fleet} xe AGV` : `${d.deviceId} · ${scenarioLabels[d.scenario]}`}
      </h2>
      <p className="muted">
        Run {d.runId} · {new Date(d.timestamp).toLocaleString('vi-VN')}
      </p>
      <div className="result-line">
        <strong>Đã nhận: {delivered} bản tin</strong>
        <span>
          {denied} từ chối / {events.length} quyết định
        </span>
      </div>
      <div className="authorization-flow">
        <strong>Không có bước duyệt thủ công</strong>
        <p>Broker tự ra quyết định theo ba cổng:</p>
        <ol>
          <li>CONNECT phải dùng MQTT 5, clean session và không khai báo Will.</li>
          <li>Username phải khớp Client ID; credential và trạng thái thiết bị được kiểm tra.</li>
          <li>PUBLISH/SUBSCRIBE được xét riêng theo topic và quyền hiện hành.</li>
        </ol>
      </div>
      {fleet === 1 && (
        <>
          <div className="row">
            <strong>{reasons[d.reason]}</strong>
            <Verdict result={d.result} />
          </div>
          <p className="muted">{reasonExplanation(d.reason, d.action)}</p>
          <VerdictTrace event={d} />
          <dl>
            <dt>Quyết định</dt>
            <dd>
              #{d.id} · {d.action.toUpperCase()}
            </dd>
            <dt>Lý do</dt>
            <dd>
              <code>{d.reason}</code>
            </dd>
            <dt>Topic</dt>
            <dd>
              <code>{d.topic || '—'}</code>
            </dd>
            <dt>Chính sách</dt>
            <dd>{d.version ? `Telemetry · v${d.version}` : 'Không có'}</dd>
            <dt>ACL tĩnh</dt>
            <dd>{d.baseline.toUpperCase()}</dd>
            <dt>Mong đợi</dt>
            <dd>{d.expected.toUpperCase()}</dd>
            {d.observed > 0 && (
              <>
                <dt>Tần suất</dt>
                <dd>
                  {d.observed} tin / {labConfig.windowMs / 1000} giây{' '}
                  {d.observed > labConfig.threshold ? '· Vượt ngưỡng' : ''}
                </dd>
              </>
            )}
            <dt>Đánh giá rule</dt>
            <dd>{(d.latencyMs * 1000).toFixed(2)} µs</dd>
          </dl>
        </>
      )}
      {events.length > 1 && (
        <div className="event-list">
          {events.map((event) => (
            <div key={event.id} className="event-decision">
              <div className="row">
                <code>
                  {event.deviceId} · {event.action.toUpperCase()}
                </code>
                <Verdict result={event.result} />
              </div>
              <strong>{reasons[event.reason]}</strong>
              <p className="muted">{reasonExplanation(event.reason, event.action)}</p>
            </div>
          ))}
        </div>
      )}
      <p className="muted">
        {d.ack?.protocolVersion === 4 ? 'CONNECT thử bằng MQTT 3.1.1' : 'MQTT 5 · QoS 1'} · Số bản tin do
        client giám sát nhận trên localhost.
      </p>
    </>
  )
}

function DeviceInfo({ device: d, ctx }: { device: Device; ctx: Props }) {
  const { busy, execute, select } = ctx
  const status = (status: Device['status']) =>
    execute({ type: 'status', deviceId: d.id, status, version: d.version })
  async function check() {
    const result = await execute({ type: 'run', deviceId: d.id, scenario: 'normal' })
    if (result) ctx.open({ kind: 'events', events: result.events, run: result.run })
  }
  return (
    <>
      <h2 id="dialog-title">
        {d.id} · Khu {d.zone}
      </h2>
      <p>
        {d.kind} · {stateLabel[d.status]} · Chính sách v{d.version}
      </p>
      <code>{topicFor(d)}</code>
      <PolicyPreview key={`${d.id}:${d.version}`} device={d} />
      <div className="result-line">
        <strong>Quyền gửi dữ liệu</strong>
        <button
          className="secondary"
          disabled={busy}
          onClick={() => execute({ type: 'policy', deviceId: d.id, publish: !d.publish, version: d.version })}
        >
          {d.publish ? 'Tắt quyền gửi' : 'Bật quyền gửi'}
        </button>
      </div>
      <p className="muted">
        Cách ly hoặc thu hồi sẽ chặn lần kết nối tiếp theo. Khôi phục không tự bật quyền gửi.
      </p>
      <div className="tools">
        {d.status === 'active' ? (
          <>
            <button disabled={busy} className="secondary" onClick={() => status('quarantined')}>
              Cách ly
            </button>
            <button disabled={busy} className="secondary danger" onClick={() => status('revoked')}>
              Thu hồi
            </button>
          </>
        ) : (
          <button disabled={busy} className="secondary" onClick={() => status('active')}>
            Khôi phục
          </button>
        )}
        <button disabled={busy} className="secondary" onClick={() => select(d.id)}>
          Chọn để mô phỏng
        </button>
        <button className="primary" disabled={busy} onClick={check}>
          Kiểm tra ngay
        </button>
      </div>
    </>
  )
}

function Evidence({ alert }: { alert: Alert }) {
  const [evidence, setEvidence] = useState<EvidencePage>()
  const [error, setError] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    setEvidence(undefined)
    setError(false)
    api
      .evidence(alert.id, controller.signal)
      .then((page) => {
        if (!controller.signal.aborted) setEvidence(page)
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true)
      })
    return () => controller.abort()
  }, [alert.id])
  if (!evidence)
    return <h2 id="dialog-title">{error ? 'Không tải được bằng chứng.' : 'Đang truy vấn nhật ký…'}</h2>
  const events = evidence.items
  return (
    <>
      <h2 id="dialog-title">Bằng chứng cảnh báo · {alert.deviceId}</h2>
      {evidence.exact ? (
        <strong className="trace-ok">
          {events.length}/{alert.observed} bản tin liên kết theo ID
        </strong>
      ) : (
        <p className="note">
          Dữ liệu cũ hoặc liên kết thiếu. Danh sách chỉ để tham khảo, không xác nhận tập bản tin gây cảnh báo.
        </p>
      )}
      <p className="muted">
        Rule <code>{alert.ruleId}</code> · {alert.observed} publish trong {labConfig.windowMs / 1000} giây ·
        ngưỡng {labConfig.threshold} · trigger {new Date(alert.timestamp).toLocaleString('vi-VN')}
      </p>
      <Replay events={events} />
      {events.length ? (
        <ol className="event-list">
          {events.map((event) => (
            <li key={event.id} className="record">
              <strong>
                #{event.id} · {event.deviceId}
              </strong>
              <div>
                {new Date(event.timestamp).toLocaleString('vi-VN')} · Run {event.runId}
              </div>
              <div>
                <code>{event.topic}</code>
              </div>
              <div>Publish allowed · delivered={String(event.delivered)}</div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="empty">Không tìm thấy quyết định publish được phép trong khoảng truy vấn.</p>
      )}
    </>
  )
}

function Health() {
  const [value, setValue] = useState('Đang kiểm tra…')
  useEffect(() => {
    api
      .health()
      .then((health) =>
        setValue(
          `Next.js: ${health.api} · SQLite: ${health.storage} · MQTT: ${health.broker === 'busy' ? 'đang chạy' : 'khởi tạo theo lượt'}`,
        ),
      )
      .catch(() => setValue('Không xác minh được trạng thái lab.'))
  }, [])
  return (
    <p className="result-line" role="status">
      {value}
    </p>
  )
}

function Register({ ctx }: { ctx: Props }) {
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const id = String(fields.get('id')).toUpperCase()
    const result = await ctx.execute({
      type: 'register',
      id,
      kind: fields.get('kind') as Device['kind'],
      zone: fields.get('zone') as Device['zone'],
    })
    if (result) ctx.open({ kind: 'device', id })
  }
  return (
    <form onSubmit={submit}>
      <h2 id="dialog-title">Đăng ký thiết bị</h2>
      <label>
        Mã thiết bị
        <input
          name="id"
          placeholder="Ví dụ: GW-01"
          required
          maxLength={15}
          pattern="[a-zA-Z][a-zA-Z0-9]{1,9}-[0-9]{2,4}"
          title="2–10 chữ hoặc số, bắt đầu bằng chữ, dấu gạch nối và 2–4 số"
        />
      </label>
      <label>
        Loại
        <select name="kind">
          <option>Gateway</option>
          <option>Sensor</option>
          <option>AGV</option>
        </select>
      </label>
      <label>
        Khu vực
        <select name="zone">
          <option>A</option>
          <option>B</option>
          <option>C</option>
        </select>
      </label>
      <button className="primary" disabled={ctx.busy}>
        Đăng ký
      </button>
    </form>
  )
}

export function Dialogs(ctx: Props) {
  const { current, close, data, error, open } = ctx
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const modal = ref.current!
    modal.showModal()
    return () => modal.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={close}
      className={current.kind === 'map' ? 'wide' : ''}
    >
      <button aria-label="Đóng" className="icon close" onClick={close}>
        <X />
      </button>
      {current.kind === 'events' && <EventInfo events={current.events} />}
      {current.kind === 'events' && current.run && <RunSummary run={current.run} />}
      {current.kind === 'run' && <RunView id={current.id} />}
      {current.kind === 'evidence' && <Evidence alert={current.alert} />}
      {current.kind === 'events' &&
        current.events.length > 0 &&
        current.events.every((d) => d.deviceId === current.events[0].deviceId) &&
        data.devices.some((d) => d.id === current.events[0].deviceId) && (
          <button
            className="secondary"
            onClick={() => open({ kind: 'device', id: current.events[0].deviceId })}
          >
            Quản lý {current.events[0].deviceId}
          </button>
        )}
      {current.kind === 'evidence' && (
        <button className="secondary" onClick={() => open({ kind: 'device', id: current.alert.deviceId })}>
          Quản lý {current.alert.deviceId}
        </button>
      )}
      {current.kind === 'device' && (
        <DeviceInfo ctx={ctx} device={data.devices.find((d) => d.id === current.id)!} />
      )}
      {current.kind === 'register' && <Register ctx={ctx} />}
      {current.kind === 'map' && (
        <>
          <h2 id="dialog-title">Sơ đồ nhà máy</h2>
          <PlantMap data={data} open={open} />
        </>
      )}
      {current.kind === 'about' && (
        <>
          <h2 id="dialog-title">CellGuard 5G · Lab nội bộ</h2>
          <Health />
          <p>1. Chọn một xe và chạy “Gửi dữ liệu hợp lệ”. Kiểm tra client giám sát đã nhận bản tin.</p>
          <p>2. Đổi sang “Gửi sai topic” để xem broker từ chối. Thử “Gửi vượt tần suất” để tạo cảnh báo.</p>
          <p>
            3. Chọn xe trên sơ đồ, cách ly, chạy lại, rồi khôi phục. So sánh với ACL tĩnh trong mục Đánh giá.
          </p>
          <p className="muted">
            Client MQTT.js → Aedes → chính sách TypeScript → SQLite → Next.js. Dữ liệu mô phỏng, không kết nối
            5G Core, PLC hoặc mạng nhà máy.
          </p>
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </dialog>
  )
}
