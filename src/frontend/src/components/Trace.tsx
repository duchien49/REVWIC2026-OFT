import { useEffect, useState } from 'react'
import { Download, Pause, Play } from 'lucide-react'
import type { Decision, RunDetail, RunRecord } from '../../../backend/src/dto/contracts'
import type { Actions } from '../types/ui'
import { api } from '../services/api'
import { flowLabel, reasons, runLabel, scenarioLabels } from '../entities/labels'
import '../styles/trace.css'

function preciseTime(ms: number) {
  return new Date(ms).toLocaleTimeString('vi-VN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
  })
}

export function VerdictTrace({ event: d }: { event: Decision }) {
  if (!d.ack && d.verified === undefined)
    return <p className="muted">Dữ liệu cũ không có ACK để kiểm chứng.</p>
  const published = d.action === 'publish'
  return (
    <div className="trace">
      <div className="trace-stages">
        <div>
          <small>Chính sách</small>
          <strong>{d.result.toUpperCase()}</strong>
        </div>
        <div>
          <small>Phản hồi MQTT</small>
          <strong>
            {d.ack
              ? `${d.ack.type.toUpperCase()} · ${d.ack.protocolVersion && d.ack.protocolVersion < 5 ? 'mã trả về' : 'reason code'} ${d.ack.code}`
              : 'Thiếu ACK'}
          </strong>
        </div>
        <div>
          <small>Client quan sát</small>
          <strong>{published ? `${d.receipts} lần nhận` : 'Không áp dụng'}</strong>
        </div>
      </div>
      <p className={d.verified ? 'trace-ok' : 'danger'}>
        {d.verified ? 'Khớp kỳ vọng' : `Có sai lệch · Kỳ vọng ${d.expected.toUpperCase()}`} ·{' '}
        {reasons[d.reason]}
      </p>
      {d.sample && (
        <p className="muted">
          {d.sample.historical ? 'Mẫu lưu đệm' : 'Mẫu trực tiếp'} #{d.sequence} · Tạo{' '}
          {preciseTime(d.sample.generatedAt)} → broker {preciseTime(d.sample.receivedAt)}
        </p>
      )}
      {d.flow && d.flow !== 'normal' && (
        <p>
          <strong>{flowLabel[d.flow]}</strong> · Nhận định mô phỏng, không tự cách ly.
        </p>
      )}
    </div>
  )
}

export function Replay({ events }: { events: Decision[] }) {
  const last = events.length - 1
  const [index, setIndex] = useState(last)
  const [playing, setPlaying] = useState(false)
  const event = events[index]
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (index + 1 >= last) setPlaying(false)
      setIndex(Math.min(last, index + 1))
    }, 750)
    return () => clearTimeout(timer)
  }, [playing, last, index])
  if (!event) return null
  function toggle() {
    if (!playing && index === last) setIndex(0)
    setPlaying(!playing)
  }
  return (
    <div className="replay">
      {last > 0 && (
        <div className="replay-controls">
          <button className="secondary" onClick={toggle}>
            {playing ? (
              <>
                <Pause />
                Tạm dừng
              </>
            ) : (
              <>
                <Play />
                Phát lại
              </>
            )}
          </button>
          <input
            type="range"
            min={0}
            max={last}
            aria-label="Vị trí sự kiện"
            value={index}
            onChange={(e) => {
              setPlaying(false)
              setIndex(Number(e.target.value))
            }}
          />
          <span>
            {index + 1}/{events.length}
          </span>
        </div>
      )}
      <div className="muted">
        {event.id > 0 ? `#${event.id}` : `Mẫu ${index + 1}`} · {event.deviceId} · {event.action.toUpperCase()}{' '}
        · Run {event.runId}
      </div>
      <code>{event.topic || 'Kết nối MQTT'}</code>
      <VerdictTrace event={event} />
      <small className="muted">Theo thứ tự ghi nhận, 0,75 giây/bước. Không gửi lại MQTT.</small>
    </div>
  )
}

export function RunSummary({ run }: { run: RunRecord }) {
  const m = run.metrics
  return (
    <div className="run-summary">
      <div className="row">
        <strong>{runLabel[run.status]}</strong>
        <a className="link" href={`/api/runs?runId=${encodeURIComponent(run.id)}&view=export`} download>
          <Download />
          Xuất lượt này
        </a>
      </div>
      {run.failureType && <p className="danger">{run.failureType}</p>}
      {m ? (
        <>
          <p>
            Đã thử gửi:{' '}
            <b>
              {m.attemptedMessages}/{m.plannedMessages}
            </b>{' '}
            · Cho phép {m.acceptedMessages} · Từ chối {m.deniedMessages}
          </p>
          {m.terminationReason && <p className="danger">Dừng sớm: {m.terminationReason}</p>}
          <p>
            Nhận {m.receivedCount} lần · {m.uniqueDelivered} tin riêng biệt · Trùng {m.duplicateCount} · Thiếu{' '}
            {m.missingCount} · Sai thứ tự {m.outOfOrderCount}
          </p>
          {m.verificationErrors > 0 && <p className="danger">{m.verificationErrors} sai lệch kiểm chứng</p>}
        </>
      ) : (
        <p className="muted">Chưa có thống kê giao nhận cho lượt này.</p>
      )}
    </div>
  )
}

export function RunView({ id }: { id: string }) {
  const [detail, setDetail] = useState<RunDetail>()
  const [error, setError] = useState(false)
  useEffect(() => {
    const ctrl = new AbortController()
    api
      .runDetail(id, ctrl.signal)
      .then((res) => {
        if (!ctrl.signal.aborted) setDetail(res)
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setError(true)
      })
    return () => ctrl.abort()
  }, [id])
  return (
    <>
      <h2 id="dialog-title">Lượt {id}</h2>
      {!detail ? (
        <p>{error ? 'Không đọc được lượt chạy.' : 'Đang tải…'}</p>
      ) : (
        <>
          <p className="muted">
            {new Date(detail.run.startedAt).toLocaleString('vi-VN')} · {detail.items.length} quyết định
          </p>
          <RunSummary run={detail.run} />
          {detail.items.length > 0 && <Replay events={detail.items} />}
          {!!detail.diagnostics?.length && (
            <>
              <p className="danger">
                Chẩn đoán riêng · {detail.diagnostics.length} sự kiện. Không cộng vào thống kê MQTT hoặc cửa
                sổ cảnh báo.
              </p>
              <Replay events={detail.diagnostics} />
            </>
          )}
        </>
      )}
    </>
  )
}

export function RunList({ open, newest }: { open: Actions['open']; newest?: number }) {
  const [offset, setOffset] = useState(0)
  const [page, setPage] = useState<{ items: RunRecord[]; total: number }>()
  const [error, setError] = useState(false)
  useEffect(() => {
    const ctrl = new AbortController()
    setPage(undefined)
    setError(false)
    api
      .runs(offset, ctrl.signal)
      .then((res) => {
        if (!ctrl.signal.aborted) setPage(res)
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setError(true)
      })
    return () => ctrl.abort()
  }, [offset, newest])
  if (!page) return <p className="empty">{error ? 'Không đọc được nhật ký lượt chạy.' : 'Đang tải…'}</p>
  return (
    <>
      {!page.total && <p className="empty">Chưa có lượt chạy.</p>}
      {page.items.map((r) => (
        <div key={r.id} className="record run-row">
          <div>
            <strong>
              {r.scenarios.length > 1 ? `${r.scenarios.length} thiết bị` : scenarioLabels[r.scenarios[0]]}
            </strong>
            <p className="muted">
              {new Date(r.startedAt).toLocaleString('vi-VN')} · {r.id}
            </p>
          </div>
          <span>{runLabel[r.status]}</span>
          <span>{r.decisionCount ?? '—'} quyết định</span>
          <button className="link" onClick={() => open({ kind: 'run', id: r.id })}>
            Xem lượt chạy
          </button>
        </div>
      ))}
      {page.total > 10 && (
        <div className="row panel-title">
          <button className="secondary" disabled={!offset} onClick={() => setOffset(offset - 10)}>
            Trước
          </button>
          Trang {offset / 10 + 1}
          <button
            className="secondary"
            disabled={offset + 10 >= page.total}
            onClick={() => setOffset(offset + 10)}
          >
            Sau
          </button>
        </div>
      )}
    </>
  )
}
