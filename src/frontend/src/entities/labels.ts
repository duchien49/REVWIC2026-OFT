import type { Decision, Device, Reason, Scenario, RunRecord } from '../../../backend/src/dto/contracts'
import type { FlowKind } from '../../../backend/src/services/context'

export const flowLabel: Record<FlowKind, string> = {
  normal: 'Trong ngưỡng',
  burst: 'Phát sinh dồn dập',
  recovery: 'Có dấu hiệu gửi bù',
  unknown: 'Chưa đủ ngữ cảnh',
}

export const runLabel: Record<RunRecord['status'], string> = {
  running: 'Đang chạy',
  completed: 'Hoàn tất',
  terminated_early: 'Dừng sớm',
  failed: 'Thất bại',
  interrupted: 'Gián đoạn',
}

export const scenarioLabels: Record<Scenario, string> = {
  normal: 'Gửi dữ liệu hợp lệ',
  wrong_topic: 'Gửi sai topic',
  subscribe: 'Đăng ký nhận ngoài quyền',
  invalid: 'Sai thông tin xác thực',
  identity_mismatch: 'Username khác Client ID',
  protocol_rejected: 'CONNECT dùng sai phiên bản giao thức',
  unknown: 'Thiết bị chưa đăng ký',
  burst: 'Gửi vượt tần suất',
  recovery: 'Gửi bù sau gián đoạn (mô phỏng)',
}
export const reasons: Record<Reason, string> = {
  authenticated: 'Xác thực thành công',
  topic_allowed: 'Đúng topic được cấp',
  bad_credential: 'Sai thông tin xác thực',
  identity_mismatch: 'Username không khớp Client ID',
  protocol_rejected: 'CONNECT vi phạm yêu cầu giao thức',
  unknown_device: 'Không có trong danh bạ',
  topic_not_allowed: 'Topic ngoài quyền',
  policy_disabled: 'Quyền gửi đã tắt',
  quarantined: 'Thiết bị đang cách ly',
  revoked: 'Đã thu hồi quyền',
}

export function reasonExplanation(reason: Reason, action: Decision['action']): string {
  if (reason === 'authenticated')
    return 'Broker đã đối chiếu username với Client ID, kiểm tra credential của lượt mô phỏng và trạng thái thiết bị trước khi chấp nhận CONNECT.'
  if (reason === 'topic_allowed') return 'Thiết bị đang hoạt động và PUBLISH đúng topic telemetry được cấp.'
  if (reason === 'bad_credential')
    return 'Credential gửi trong CONNECT không khớp credential ngẫu nhiên của thiết bị trong lượt mô phỏng.'
  if (reason === 'identity_mismatch')
    return 'Broker từ chối CONNECT vì username không trùng Client ID; chưa cấp phiên MQTT.'
  if (reason === 'protocol_rejected')
    return 'Broker từ chối CONNECT vì không đáp ứng MQTT 5, clean session hoặc quy tắc không dùng Will.'
  if (reason === 'unknown_device')
    return 'Client ID không có thiết bị tương ứng trong registry của lượt mô phỏng.'
  if (reason === 'quarantined')
    return 'Registry đánh dấu thiết bị đang cách ly nên broker không chấp nhận CONNECT.'
  if (reason === 'revoked') return 'Registry đã thu hồi quyền thiết bị nên broker không chấp nhận CONNECT.'
  if (reason === 'policy_disabled')
    return 'Thiết bị đã xác thực nhưng quyền PUBLISH telemetry đang tắt trong policy.'
  return action === 'subscribe'
    ? 'Topic filter đăng ký nằm ngoài phạm vi được cấp cho thiết bị.'
    : 'Topic PUBLISH không trùng topic telemetry được cấp cho thiết bị.'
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
