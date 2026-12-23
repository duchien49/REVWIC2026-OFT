import React, { useEffect, useState } from 'react'
import type { Device, History } from '../../../backend/src/dto/contracts'
import { reasons, stateLabel } from '../entities/labels'
import { previewPolicy, type PreviewChange } from '../entities/preview'
import { api } from '../services/api'

export function PolicyPreview({ device }: { device: Device }): React.ReactElement {
  const [open, setOpen] = useState(false)
  return (
    <details className="policy-preview" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="link">Xem trước tác động</summary>
      {open && <PreviewBody key={`${device.id}:${device.version}`} device={device} />}
    </details>
  )
}

function PreviewBody({ device }: { device: Device }) {
  const [page, setPage] = useState<History | 'error'>()
  const [change, setChange] = useState<PreviewChange>(
    device.status !== 'active' ? 'restore' : device.publish ? 'quarantine' : 'enable',
  )

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const query = new URLSearchParams({ deviceId: device.id, action: 'publish', limit: '100' })
    api
      .history(query, signal)
      .then((history) => {
        if (!signal.aborted) setPage(history)
      })
      .catch(() => {
        if (!signal.aborted) setPage('error')
      })
    return () => controller.abort()
  }, [device.id])

  if (page === 'error') {
    return <p role="alert">Không tải được lịch sử gửi. Đóng và mở lại phần xem trước để thử lại.</p>
  }
  return (
    <div className="policy-preview-body">
      <p className="muted">
        Chính sách hiện tại v{device.version}: {stateLabel[device.status]} · Quyền gửi{' '}
        {device.publish ? 'bật' : 'tắt'}.
      </p>
      <label className="tools">
        Giả định
        <select value={change} onChange={(event) => setChange(event.currentTarget.value as PreviewChange)}>
          <option value="quarantine">Cách ly</option>
          <option value="restore">Khôi phục</option>
          <option value="disable">Tắt quyền gửi</option>
          <option value="enable">Bật quyền gửi</option>
        </select>
      </label>
      <p className="muted">
        Giả sử danh tính hợp lệ. Chỉ đối chiếu các topic đã ghi nhận, không áp dụng thay đổi.
      </p>
      <div role="status">
        {page ? <Impact device={device} page={page} change={change} /> : <p>Đang tải lịch sử gửi…</p>}
      </div>
    </div>
  )
}

function Impact({ device, page, change }: { device: Device; page: History; change: PreviewChange }) {
  const { sampled, onTopic, changed, lost, gained, flows } = previewPolicy(device, page.items, change)
  if (!sampled) return <p>Chưa có topic để đối chiếu (0/{page.total} lượt publish).</p>

  return (
    <>
      <p className="muted">
        Xét {sampled} lượt publish mới nhất trong tổng số {page.total} (tối đa 100 lượt). {onTopic} lượt đúng
        topic của thiết bị.
      </p>
      <div className="result-line policy-preview-impact">
        <strong>
          {changed} lượt đổi quyền trên {flows.length} topic
        </strong>
        <span>
          Mất quyền: {lost} · Được quyền: {gained}
        </span>
      </div>
      {flows.map(({ topic, count, before, after }) => (
        <p className="policy-preview-flow" key={topic}>
          <code>{topic}</code> · {count} lượt
          <br />
          {before === 'topic_allowed'
            ? `Mất quyền: Cho phép → Từ chối (${reasons[after]})`
            : `Được quyền: Từ chối (${reasons[before]}) → Cho phép`}
        </p>
      ))}
    </>
  )
}
