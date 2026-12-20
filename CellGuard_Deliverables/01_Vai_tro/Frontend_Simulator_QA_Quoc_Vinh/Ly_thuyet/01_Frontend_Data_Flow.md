# Lý thuyết M4.1 — Frontend, data flow và accessibility

## Learning outcomes

M4 cần đọc được response API, đưa trạng thái thành phần giao diện dễ hiểu, xác định nơi thực sự ra quyết định policy, và chỉ ra uncertainty/evidence thay vì để UI khẳng định quá mức.

## Ranh giới vai trò

React xây UI component/state [R26]; Next.js App Router cung cấp route, page và HTTP handlers [R48]. UI gọi API và hiển thị response. Broker Aedes gọi policy ở backend; giao diện không phải điểm enforcement. Nút đổi màu hoặc text “đã chặn” không chứng minh MQTT broker từ chối; cần decision record, reason, client outcome hoặc observer evidence.

## Luồng dữ liệu của repo

```mermaid
sequenceDiagram
    actor Operator
    participant UI as Next.js + React UI
    participant API as Route Handler + controller
    participant Lab as Lab service
    participant Broker as Aedes broker
    participant Client as MQTT.js simulator/observer
    participant DB as SQLite
    Operator->>UI: chọn scenario, gửi thao tác
    UI->>API: POST JSON + X-CellGuard lab
    API->>Lab: validate schema, chạy lab
    Lab->>Broker: tạo listener loopback theo lượt
    Client->>Broker: CONNECT / PUBLISH / SUBSCRIBE
    Broker->>Lab: policy decision + reason
    Broker-->>Client: allow/deny và telemetry
    Lab->>DB: lưu decisions, alerts, run
    API-->>UI: JSON result + overview
    UI-->>Operator: trạng thái, reason, evidence
```

Source of truth: `src/backend/src/infra/broker.ts` và `services/policy.ts` cho decision; `repositories/repository.ts`/SQLite cho record; UI render từ API. `src/backend/src/middleware/local.ts` giới hạn thao tác về loopback/header lab, không phải xác thực tài khoản quản trị. Không triển khai app này lên mạng công cộng.

## Mô hình màn hình và trạng thái

- **Devices:** identity, loại, zone logic, publish enabled, status, version; không hiện credential.
- **Alerts:** device, observed rate, threshold/window, timestamp, run/status và liên kết tới decision evidence.
- **History:** action, topic, allow/deny, reason, timestamp, run.
- **Audit:** actor placeholder hiện tại, before/after, time. Không mô tả `local-operator` như tài khoản đã xác thực.
- **Metrics:** ghi rõ phạm vi tích lũy toàn bộ decisions đã lưu; các kịch bản có thể bị trộn. Không gọi là benchmark theo từng run.
- **Simulator:** chỉ sinh dữ liệu tổng hợp; không điều khiển thiết bị thật.

Mỗi trang cần xử lý loading, empty, error và dữ liệu mới/cũ. Lỗi request không được trình bày như dữ liệu mới nhất. Hạn chế lưu/render payload. Timestamp cần chỉ rõ múi giờ khi xuất khỏi ứng dụng.

## Accessibility và usability review

1. Dùng heading theo thứ bậc, label gắn đúng input, thông báo lỗi đọc được bằng assistive technology.
2. Thử Tab/Shift+Tab/Enter/Escape và focus có thể nhìn thấy.
3. Trạng thái phải có text/icon, không chỉ đổi màu; bảng có header ngữ nghĩa.
4. Kiểm tra layout ở viewport hẹp, zoom 200% và chuỗi dài (device ID/topic).
5. Báo issue kèm bước tái hiện, expected/actual, trình duyệt/viewport và ảnh đã xóa dữ liệu nhạy cảm.

Nguồn: [React Learn R26](../../../03_So_khao/02_References/Reference_Register.md#r26), [Next.js App Router R48](../../../03_So_khao/02_References/Reference_Register.md#r48).
