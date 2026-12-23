# LƯU TRỮ — Kiến trúc tham chiếu trước khi có demo hiện hành

> **Không dùng các thành phần FastAPI/Vite/EMQX/Mosquitto dưới đây như mô tả demo đang chạy.** Tài liệu này giữ quyết định/phương án thiết kế trước đó. Kiến trúc code đã rà soát nằm tại [02_Kien_truc_hien_hanh.md](../03_System_Architecture/Current_Architecture.md); contract đang thực thi tại [API Contract hiện hành](../04_System_Design/API_Contract.md).

## 1. Mục tiêu kiến trúc

Software PoC trong lab: CellGuard quản lý identity tầng ứng dụng, quyết định quyền MQTT; broker thi hành. Transport có thể Ethernet/Wi-Fi, 5G, testbed 5G hoặc mock. Chỉ gọi là kiểm thử 5G khi môi trường/điều kiện được mô tả. CellGuard không thay bảo mật 5G System theo 3GPP TS 33.501 [R05].

## 2. Thành phần và trách nhiệm

| Thành phần | Khái niệm | Trách nhiệm | MVP |
|---|---|---|---|
| Simulator/device lab | Subject | ID/credential riêng; phát event normal hoặc scenario có nhãn | Có |
| 5G/IP transport | Connectivity | Chuyển tiếp lưu lượng; context chỉ khi được cấp quyền | Mock/transport; lab tùy chọn |
| MQTT broker | PEP | CONNECT, thi hành publish/subscribe allow/deny | Có; chốt sau spike |
| FastAPI | PE/PA + admin API | Tra registry/policy, tạo decision/audit | Có |
| Registry/policy store | PIP/data | Identity, role, allowlist, state | SQLite ban đầu |
| Behavior monitor | Detection | Đếm metadata/rate; so rule rõ ràng | Rule-based |
| Alert/audit | Evidence | Lưu decision, reason, evidence và xử lý | Có |
| React dashboard | Presentation | Xem device/alert/audit; không tự quyết định quyền | Tối giản |

Zero Trust dựa trên subject/resource/policy/context có thể kiểm tra, không chỉ dựa vào “mạng trong”. Ánh xạ PE/PA/PEP dựa trên NIST SP 800-207 [R02].

## 3. Sơ đồ thành phần

~~~mermaid
flowchart LR
  D[Device Simulator / Lab Device] -->|MQTT over IP| B[MQTT Broker - PEP]
  N[5G real, 5G testbed, or other IP transport] -. transport/context only .-> D
  B -->|HTTP authn/authz if supported| API[FastAPI - Registry, Policy Engine, Audit]
  API <--> DB[(SQLite first; PostgreSQL later)]
  D -->|Telemetry metadata| MON[Behavior Monitor]
  MON --> DB
  MON --> AL[Alert Manager]
  UI[React + Vite Dashboard] -->|Admin/query API| API
  API -->|Allow/Deny| B
  B -->|Enforcement| D
~~~

## 4. Luồng quyết định

~~~mermaid
sequenceDiagram
  participant Device as Device Simulator
  participant Broker as MQTT Broker PEP
  participant API as FastAPI PE
  participant Store as Registry and Policy DB
  participant Monitor as Behavior Monitor
  participant UI as Dashboard
  Device->>Broker: CONNECT using unique lab identity
  Broker->>API: authentication request, if configured
  API->>Store: lookup device and credential state
  Store-->>API: active, revoked, or unknown
  API-->>Broker: authentication result
  Device->>Broker: PUBLISH or SUBSCRIBE
  Broker->>API: authorization request with client, action, topic
  API->>Store: load policy and device role
  Store-->>API: allowlist and state
  API->>API: evaluate explicit policy
  API->>Store: save decision, reason, timestamp
  API-->>Broker: allow or deny
  Broker-->>Device: enforce result
  Device->>Monitor: synthetic or lab telemetry metadata
  Monitor->>Store: event and alert evidence
  UI->>API: query device, alert, and audit
~~~

Authn xác định client/credential có được kết nối; authz xác định hành động/tài nguyên được phép [R16–R18]. Endpoint dưới đây do CellGuard đề xuất, không phải API chuẩn EMQX.

## 5. Hợp đồng endpoint đề xuất

| Method/path | Caller | Input tối thiểu | Output |
|---|---|---|---|
| POST /internal/mqtt/authenticate | Broker | client_id, username, credential/proof | allow/deny; không trả secret |
| POST /internal/mqtt/authorize | Broker | client_id, username, topic, action | allow/deny qua adapter broker |
| POST /api/devices | Dashboard/admin | device_id, type, role, status, allowlist | summary không secret |
| POST /api/policies | Dashboard/admin | subject, topic, action, effect, reason | summary + audit id |
| GET /api/devices | Dashboard | filter/paging | danh sách giới hạn |
| GET /api/alerts | Dashboard | status/device/paging | alert và evidence đã lọc |
| GET /api/audit | Dashboard/admin | time range/actor/result | audit đã phân trang |

## 6. Mô hình dữ liệu tối thiểu

| Table | Trường gợi ý | Kiểm soát |
|---|---|---|
| devices | device_id, type, site/zone giả lập, role, client_id, credential_ref, status, created_at, last_seen | Không lưu password/private key rõ; status active/revoked/quarantined |
| policies | policy_id, subject, topic/resource, action, effect, condition, priority, enabled, updated_by, updated_at | Deny by default; validate wildcard/topic |
| events | event_id, timestamp, device_id, event_type, topic, action, rate, run_id, label, source | Synthetic/lab; payload chỉ thu khi cần |
| decisions | decision_id, request_id, device_id, action, topic, result, reason_code, policy_id, latency_ms, timestamp | Ghi allow/deny; không lộ stack trace |
| alerts | alert_id, device_id, rule_id, severity, evidence, status, created_at, resolved_at | Deviation không tự động là attack |
| audit_logs | audit_id, actor, action, target, before_state, after_state, timestamp | Hạn chế dữ liệu nhạy cảm |

## 7. Ma trận policy mẫu

| Identity | Action | Topic | Expected |
|---|---|---|---|
| sensor-a active | publish | plant/zone-a/sensor-a/telemetry | allow |
| sensor-a active | publish | plant/admin/config | deny + topic_not_allowed |
| sensor-a active | subscribe | plant/zone-a/sensor-a/config | allow nếu policy cấp |
| unknown-device | connect | any | deny + unknown_device |
| sensor-a revoked | connect | any | deny + credential_revoked |
| sensor-a active | publish vượt rate | topic hợp lệ | theo policy; alert ghi count/window/threshold |

Deny phải được broker/adapter thực thi, không chỉ hiển thị trên UI.

## 8. Quyết định broker — spike trước khi chốt

### EMQX HTTP authorization

Tài liệu EMQX mô tả HTTP authorizer gửi request cho publish/subscribe; body có result allow/deny/ignore. HTTP status khác 200/204 có thể thành ignore và chuyển tiếp sang authorizer kế tiếp. Vì vậy timeout/error không tự động đồng nghĩa deny: đặt authorizer cuối chuỗi là deny, rà mọi authorizer, bỏ ACL allow rộng, rồi thử no-match, timeout, 500, API unreachable [R17–R19].

Xác minh release, edition, license và topology. Trang HTTP authorizer tham khảo thuộc tài liệu EMQX Enterprise; không suy ra mọi bản self-hosted/managed có cùng tính năng [R17, R19].

### Mosquitto Dynamic Security

Mosquitto Dynamic Security quản lý client/group/role/ACL bằng plugin runtime; nó không tự gọi FastAPI mỗi publish. Nếu chọn, Policy Administrator đồng bộ policy vào broker; kiến trúc là policy push/sync, không phải online decision per request [R20].

### Decision record

Lưu broker/version/edition/license; authn/authz hỗ trợ; mapping fields/action/topic; kết quả unknown/revoked/allow/deny/timeout/500/no-match; cache TTL và revoke delay; cách dọn lab; người quyết định/ngày.

## 9. Ranh giới 5G

- 3GPP TS 33.501 là nguồn chuẩn về security architecture/procedures 5G System [R05].
- Open5GS/UERANSIM là testbed phần mềm nếu cấu hình đúng, không phải radio thương mại [R34–R35].
- Chạy Ethernet/Wi-Fi chỉ chứng minh logic MQTT/CellGuard trong cấu hình IP đó.
- Chạy qua 5G mà không có API/context nhà mạng thì mô tả là “chạy qua kết nối 5G”, không phải “tích hợp bảo mật 5G Core”.
## Cập nhật broker theo tài liệu EMQX rà soát ngày 17/12/2026

- Từ EMQX 6.0, no-match mặc định được đổi sang deny; trước đó mặc định có thể khác. Luôn cấu hình và kiểm tra rõ.
- Từ EMQX 6.3.3, authorization.ignore_backend_failures phụ thuộc security profile; legacy có thể tiếp tục authorizer kế tiếp, hardened deny. Các bản trước khác về setting/default. Chọn explicit behavior theo version đang cài [R18].
- deny_action mặc định ignore: request bị bỏ im lặng; chọn disconnect nếu phù hợp và chấp nhận ảnh hưởng client hợp lệ. Đây là cách phản hồi sau một decision deny, khác với quyết định allow/deny.
- Cache có thể giữ kết quả cũ. Thay policy không tự thu hồi subscription đã được thiết lập hoặc session persistent; revoke cần clear/disconnect/delete session theo hành vi broker/version [R18].
- Vì vậy, “fail-closed” chỉ được ghi sau khi thử backend 500/timeout/no-match, policy revoke khi client đang subscribe, client reconnect/persistent session và broker logs.
