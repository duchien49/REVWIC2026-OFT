# M4 theory 1 — Frontend, data flow và accessibility

## Learning outcomes
Thiết kế dashboard đọc được; map API response thành UI states; phân biệt source of truth giữa backend/broker/UI; trình bày alert với evidence và uncertainty.

## Frontend role
React dựng UI theo components/state [R26]. Frontend hiển thị và gửi admin/query request; không phải điểm enforcement. Nếu UI nói “blocked” chỉ vì button đổi màu, đó không phải bằng chứng broker chặn.

## Dashboard information architecture
- Devices: device id/type/status/last seen, không hiển thị credential.
- Alerts: severity, rule, evidence, status, created time.
- Decisions/audit: action, resource, result, reason code, time, policy version.
- Policy: chỉ cho admin có thẩm quyền; form validation và confirmation cho thay đổi.
- Run/session: scenario id, run id, synthetic/lab tag.

## UI states
Mỗi trang cần loading, empty, error, stale data và success states. Hiển thị timestamp, timezone, pagination/limit. Khi server trả lỗi, không trình bày dữ liệu cũ như dữ liệu hiện tại. Hạn chế payload/topic/private fields.

## Accessible tables and color
Dùng heading hierarchy, labels gắn form controls, keyboard focus, contrast đủ, trạng thái không chỉ phân biệt bằng màu. Status có text icon/label. Bảng có caption/column headings; lỗi form chỉ rõ field.

## Data flow
UI → FastAPI admin/query API → store. MQTT broker → backend decision/event. Alert/decision do backend tạo; UI render response. Log/audit là nguồn kiểm tra khi UI và broker có khác biệt.
Nguồn: [React](../../../02_References/Reference_Register.md#r26), [FastAPI](../../../02_References/Reference_Register.md#r21).