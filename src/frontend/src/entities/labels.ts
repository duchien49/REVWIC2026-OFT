import type { Device, Reason, Scenario } from '../../../backend/src/dto/contracts'

export const scenarioLabels: Record<Scenario, string> = {
  normal: 'Gửi dữ liệu hợp lệ',
  wrong_topic: 'Gửi sai topic',
  subscribe: 'Đăng ký nhận ngoài quyền',
  invalid: 'Sai thông tin xác thực',
  unknown: 'Thiết bị chưa đăng ký',
  burst: 'Gửi vượt tần suất',
}
export const reasons: Record<Reason, string> = {
  authenticated: 'Xác thực thành công',
  topic_allowed: 'Đúng topic được cấp',
  bad_credential: 'Sai thông tin xác thực',
  unknown_device: 'Không có trong danh bạ',
  topic_not_allowed: 'Topic ngoài quyền',
  policy_disabled: 'Quyền gửi đã tắt',
  quarantined: 'Thiết bị đang cách ly',
  revoked: 'Đã thu hồi quyền',
}
export const stateLabel: Record<Device['status'], string> = {
  active: 'Hoạt động',
  quarantined: 'Cách ly',
  revoked: 'Đã thu hồi',
}

export function percent(value: number, total: number): string {
  return total ? `${Number(((100 * value) / total).toFixed(1))}%` : '—'
}

export function clock(iso: string): string {
  return new Date(iso).toLocaleTimeString('vi-VN', { hour12: false })
}

export function auditLabel(text: string): string {
  if (!text) return 'Chưa đăng ký'
  if (!text.startsWith('{')) return text
  const d: Device = JSON.parse(text)
  return `${stateLabel[d.status]} · Gửi ${d.publish ? 'bật' : 'tắt'} · v${d.version}`
}
