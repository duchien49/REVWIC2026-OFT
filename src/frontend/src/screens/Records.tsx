import { useEffect, useState } from 'react'
import { ArrowRight, BellRing, ChevronRight, Cpu, Plus } from 'lucide-react'
import { labConfig } from '../../../../config/lab'
import { topicFor, type Overview, type History as Log, type Alert } from '../../../backend/src/dto/contracts'
import { auditLabel, percent, stateLabel, flowLabel } from '../entities/labels'
import { RunList } from '../components/Trace'
import { Experiments } from '../components/Experiments'
import { Decisions } from '../components/Decisions'
import { api } from '../services/api'
import type { Actions } from '../types/ui'

interface Props extends Actions {
  data: Overview
}

export function Devices({ data, open }: Props) {
  const [search, setSearch] = useState('')
  const [zone, setZone] = useState('')
  const [status, setStatus] = useState('')
  const visible = data.devices.filter(
    (d) =>
      (!zone || d.zone === zone) &&
      (!status || d.status === status) &&
      d.id.includes(search.trim().toUpperCase()),
  )
  return (
    <section className="panel">
      <div className="row panel-title">
        <div className="tools filters">
          <input
            type="search"
            aria-label="Tìm thiết bị"
            placeholder="Tìm mã thiết bị…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select aria-label="Khu vực" value={zone} onChange={(e) => setZone(e.target.value)}>
            <option value="">Mọi khu</option>
            {['A', 'B', 'C'].map((z) => (
              <option key={z} value={z}>
                Khu {z}
              </option>
            ))}
          </select>
          <select aria-label="Trạng thái" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Mọi trạng thái</option>
            {Object.entries(stateLabel).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
          <span className="muted">{visible.length} thiết bị</span>
        </div>
        <button className="primary" onClick={() => open({ kind: 'register' })}>
          <Plus />
          Đăng ký thiết bị
        </button>
      </div>
      {visible.length ? (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Thiết bị</th>
                <th>Loại</th>
                <th>Vùng</th>
                <th>Topic được cấp</th>
                <th>Quyền gửi</th>
                <th>Trạng thái</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {visible.map((d) => (
                <tr key={d.id} onClick={() => open({ kind: 'device', id: d.id })}>
                  <td>
                    <strong>
                      <Cpu size={16} />
                      {d.id}
                    </strong>
                  </td>
                  <td>{d.kind}</td>
                  <td>Khu {d.zone}</td>
                  <td>
                    <code>{topicFor(d)}</code>
                  </td>
                  <td>
                    <span className="mobile-label">Quyền gửi: </span>
                    {d.publish ? 'Bật' : 'Tắt'} · v{d.version}
                  </td>
                  <td>
                    <span className={`badge ${d.status === 'active' ? 'green' : 'red'}`}>
                      {stateLabel[d.status]}
                    </span>
                  </td>
                  <td>
                    <button className="icon" aria-label={`Chi tiết ${d.id}`}>
                      <ChevronRight />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="empty">Không có thiết bị phù hợp.</p>
      )}
    </section>
  )
}

export function Alerts({ data, busy, execute, open }: Props) {
  const [result, setResult] = useState('open')
  const [offset, setOffset] = useState(0)
  const [records, setRecords] = useState<{ items: Alert[]; total: number }>()
  const [error, setError] = useState(false)
  const newest = data.alerts[0]?.id
  useEffect(() => {
    const ctrl = new AbortController()
    setError(false)
    setRecords(undefined)
    api
      .alerts(new URLSearchParams({ result, offset: String(offset) }), ctrl.signal)
      .then((response) => {
        if (ctrl.signal.aborted) return
        if (!response.items.length && offset) setOffset(offset - 20)
        else setRecords(response)
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setError(true)
      })
    return () => ctrl.abort()
  }, [result, offset, newest, data.stats.alerts])
  return (
    <section className="panel">
      <div className="row panel-title">
        <h2>
          <BellRing />
          Vượt tần suất gửi · {data.stats.alerts} đang mở
        </h2>
        <div className="tabs">
          {[
            ['open', 'Đang mở'],
            ['closed', 'Đã xử lý'],
          ].map(([key, label]) => (
            <button
              key={key}
              aria-pressed={key === result}
              onClick={() => {
                setResult(key)
                setOffset(0)
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {!records && (
        <p className="empty">{error ? 'Không tải được cảnh báo. Hãy thử tải lại.' : 'Đang tải…'}</p>
      )}
      {records?.total === 0 && <p className="empty">Không có cảnh báo trong nhóm này.</p>}
      {records?.items.map((a) => (
        <div className="record row" key={a.id}>
          <div>
            <button className="link" onClick={() => open({ kind: 'device', id: a.deviceId })}>
              {a.deviceId} <ArrowRight />
            </button>
            {a.flow && (
              <p>
                <strong>{flowLabel[a.flow]}</strong>
              </p>
            )}
            <p>
              Quy tắc <code>{a.ruleId}</code> · {a.observed} bản tin trong {labConfig.windowMs / 1000} giây ·
              ngưỡng {labConfig.threshold}
            </p>
            <span className="muted">
              {new Date(a.timestamp).toLocaleString('vi-VN')} · Run {a.runId}
            </span>
          </div>
          <div className="tools">
            <button className="link" onClick={() => open({ kind: 'evidence', alert: a })}>
              Xem bằng chứng
            </button>
            {a.acknowledged ? (
              <span className="badge green">Đã xác nhận</span>
            ) : (
              <button
                className="secondary"
                disabled={busy}
                onClick={() => execute({ type: 'ack', id: a.id })}
              >
                Xác nhận
              </button>
            )}
          </div>
        </div>
      ))}
      {records && records.total > 20 && (
        <div className="row panel-title">
          <button className="secondary" disabled={!offset} onClick={() => setOffset(offset - 20)}>
            Trước
          </button>
          <span>Trang {offset / 20 + 1}</span>
          <button
            className="secondary"
            disabled={offset + 20 >= records.total}
            onClick={() => setOffset(offset + 20)}
          >
            Sau
          </button>
        </div>
      )}
      <p className="note">Chọn mã thiết bị để kiểm tra hoặc cách ly. Xác nhận không tự chặn thiết bị.</p>
    </section>
  )
}

export function History({ data, open, initialResult }: Props & { initialResult: string }) {
  const [section, setSection] = useState<'history' | 'audit' | 'runs'>('history')
  const [result, setResult] = useState(initialResult)
  const [action, setAction] = useState('all')
  const [search, setSearch] = useState('')
  const [offset, setOffset] = useState(0)
  const [page, setPage] = useState<Log>()
  const [error, setError] = useState(false)
  const newest = data.decisions[0]?.id
  useEffect(() => {
    if (section !== 'history') return
    const ctrl = new AbortController()
    setPage(undefined)
    setError(false)
    const query = new URLSearchParams({ result, action, search, offset: String(offset) })
    api
      .history(query, ctrl.signal)
      .then((value) => {
        if (!ctrl.signal.aborted) setPage(value)
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setError(true)
      })
    return () => ctrl.abort()
  }, [result, action, search, offset, newest, section])
  return (
    <section className="panel">
      <div className="row panel-title">
        <div className="tabs history-tabs">
          <button aria-pressed={section === 'history'} onClick={() => setSection('history')}>
            Quyết định
          </button>
          <button aria-pressed={section === 'runs'} onClick={() => setSection('runs')}>
            Lượt chạy
          </button>
          <button aria-pressed={section === 'audit'} onClick={() => setSection('audit')}>
            Quản trị
          </button>
        </div>
        {section === 'history' && (
          <div className="tools filters">
            <input
              type="search"
              placeholder="Thiết bị, topic, run ID…"
              aria-label="Tìm thiết bị, topic, lý do hoặc run ID"
              value={search}
              maxLength={80}
              onChange={(e) => {
                setSearch(e.target.value)
                setOffset(0)
              }}
            />
            <select
              aria-label="Thao tác"
              value={action}
              onChange={(e) => {
                setAction(e.target.value)
                setOffset(0)
              }}
            >
              <option value="all">Mọi thao tác</option>
              {['connect', 'publish', 'subscribe'].map((item) => (
                <option value={item} key={item}>
                  {item.toUpperCase()}
                </option>
              ))}
            </select>
            <select
              aria-label="Kết quả"
              value={result}
              onChange={(e) => {
                setResult(e.target.value)
                setOffset(0)
              }}
            >
              <option value="all">Tất cả</option>
              <option value="allow">Cho phép</option>
              <option value="deny">Từ chối</option>
            </select>
          </div>
        )}
      </div>
      {section === 'runs' ? (
        <RunList open={open} newest={newest} />
      ) : section === 'audit' ? (
        <>
          {data.audit.map((a) => (
            <div key={a.id} className="record">
              <strong>{a.deviceId}</strong> · {new Date(a.timestamp).toLocaleString('vi-VN')} ·{' '}
              <code>{a.actor}</code>
              <p>
                {auditLabel(a.before)} → {auditLabel(a.after)}
              </p>
            </div>
          ))}
          <p className="note">
            {data.audit.length ? 'Tối đa 100 thao tác gần nhất.' : 'Chưa có thay đổi quản trị.'}
          </p>
        </>
      ) : page ? (
        <>
          <Decisions items={page.items} open={open} />
          <div className="row panel-title">
            <span>
              {page.total} quyết định · Trang {offset / 20 + 1}
            </span>
            <div className="tools">
              <button className="secondary" disabled={!offset} onClick={() => setOffset(offset - 20)}>
                Trước
              </button>
              <button
                className="secondary"
                disabled={offset + 20 >= page.total}
                onClick={() => setOffset(offset + 20)}
              >
                Sau
              </button>
            </div>
          </div>
        </>
      ) : (
        <p className="empty">
          {error ? 'Không tải được nhật ký. Hãy đổi bộ lọc hoặc tải lại trang.' : 'Đang tải…'}
        </p>
      )}
    </section>
  )
}

export function Metrics({ data }: Props) {
  const [lab, setLab] = useState(false)
  return (
    <>
      <div className="tabs history-tabs" aria-label="Chế độ đánh giá">
        <button aria-pressed={!lab} onClick={() => setLab(false)}>
          Nhật ký MQTT
        </button>
        <button aria-pressed={lab} onClick={() => setLab(true)}>
          Thí nghiệm mạng
        </button>
      </div>
      {lab ? <Experiments /> : <Cumulative data={data} />}
    </>
  )
}

function Cumulative({ data }: { data: Overview }) {
  const s = data.stats
  const valid = s.allow + s.deny - s.expectedDeny
  const rows = [
    ['Chặn đúng', s.blocked, s.baselineBlocked, s.expectedDeny],
    ['Cho phép nhầm', s.expectedDeny - s.blocked, s.expectedDeny - s.baselineBlocked, s.expectedDeny],
    ['Từ chối nhầm', s.falseDenies, s.baselineFalseDenies, valid],
  ] as const
  return (
    <section className="panel">
      <h2 className="panel-title">CellGuard và ACL tĩnh · tổng hợp tích lũy</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Chỉ số</th>
              <th>CellGuard</th>
              <th>ACL đối chiếu</th>
              <th>Số mẫu</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, actual, baseline, total]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>
                  <strong>{percent(actual, total)}</strong>
                </td>
                <td>{percent(baseline, total)}</td>
                <td>{total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="record">
        <strong>
          {s.delivered} bản tin đã nhận · {s.allow + s.deny} quyết định
        </strong>
        <p>
          Thời gian trung bình đánh giá quy tắc:{' '}
          {s.averageMs == null ? '—' : `${(s.averageMs * 1000).toFixed(2)} µs`}. Không bao gồm thời gian mạng,
          giao nhận và ghi SQLite.
        </p>
        <p>
          ACL tĩnh được tính đối chiếu trên cùng yêu cầu, kiểm tra định danh và topic ban đầu nhưng không cập
          nhật trạng thái hay quyền mới. Không chạy broker thứ hai.
        </p>
        <p className="muted">
          Chỉ tính quyết định đã chốt, kể cả lượt dừng sớm. Lượt lỗi được lưu riêng trong Nhật ký → Lượt chạy.
          Các chỉ số có thể trộn nhiều kịch bản; đây chưa phải so sánh có kiểm soát theo từng run. Mẫu tổng
          hợp trên localhost. Nhãn mong đợi lấy từ kịch bản và cấu hình trước khi chạy. Dấu — nghĩa là chưa có
          mẫu. Không phải phép đo 5G thực.
        </p>
      </div>
    </section>
  )
}
