import { ChevronRight, CircleCheck, CircleX } from 'lucide-react'
import type { Decision, Result } from '../../../backend/src/dto/contracts'
import { clock, reasons } from '../entities/labels'
import type { Actions } from '../types/ui'

export function Verdict({ result }: { result: Result }) {
  return result === 'allow' ? (
    <span className="badge green">
      <CircleCheck />
      Cho phép
    </span>
  ) : (
    <span className="badge red">
      <CircleX />
      Từ chối
    </span>
  )
}

export function Decisions({ items, open }: { items: Decision[]; open: Actions['open'] }) {
  if (!items.length)
    return <p className="empty">Chưa có quyết định phù hợp. Chạy một kịch bản hoặc đổi bộ lọc.</p>
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Thời gian</th>
            <th>Thiết bị</th>
            <th>Thao tác</th>
            <th>Topic MQTT</th>
            <th>Quyết định</th>
            <th>Lý do</th>
            <th aria-label="Chi tiết" />
          </tr>
        </thead>
        <tbody>
          {items.map((d) => (
            <tr key={d.id} onClick={() => open({ kind: 'events', events: [d] })}>
              <td className="time">{clock(d.timestamp)}</td>
              <td>
                <strong>{d.deviceId}</strong>
              </td>
              <td>
                <code>{d.action.toUpperCase()}</code>
              </td>
              <td>
                <code>{d.topic || '—'}</code>
              </td>
              <td>
                <Verdict result={d.result} />
              </td>
              <td>{reasons[d.reason]}</td>
              <td>
                <button className="icon" aria-label={`Chi tiết #${d.id}`}>
                  <ChevronRight />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
