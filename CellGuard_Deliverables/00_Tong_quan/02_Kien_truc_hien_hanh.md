# Kiến trúc hiện hành — CellGuard demo trong repository

**Rà soát:** 23/12/2026 · **Trạng thái:** mô tả code nhìn thấy trong repo, chưa phải chứng nhận kiểm thử.

## 1. Phạm vi thực thi

Demo là testbed MQTT tổng hợp chạy trên một máy Node.js: Next.js/React UI → Next.js Route Handlers/controller → service `Lab` → Aedes broker tạm trên loopback → MQTT.js simulator/observer → SQLite. Policy được thực thi trong các Aedes hooks qua code TypeScript; repo không dùng FastAPI, EMQX, Mosquitto, Docker, Vite hoặc Python/Paho trong đường chạy này.

Mục tiêu là kiểm thử policy/access evidence ở lớp ứng dụng/broker. MQTT identity trong demo không phải SIM/USIM identity; app không tích hợp 5G Core/AKA, radio, mobility/handover, PLC hoặc mạng OT. 5G là bối cảnh/transport tương lai cần xác nhận; không gọi kết quả loopback là đo 5G. 5G System security có ranh giới riêng trong 3GPP [R05].

## 2. Thành phần và trách nhiệm

| Thành phần | Vị trí/code | Nhiệm vụ thực tế | Giới hạn |
|---|---|---|---|
| Next.js App Router | `src/backend/app/` | Trang, `/health`, route handler `/api/[resource]` | Chạy Node; không phải FastAPI |
| Controller/schema | `src/backend/src/api/controller.ts`, `schemas/input.ts`, `dto/contracts.ts` | Kiểm tra request, route operation, trả API JSON | UI header guard không phải account authentication |
| UI | `src/frontend/src/` | Devices, simulator, alerts, history, metrics | Presentation; không phải policy enforcement |
| Lab orchestrator | `src/backend/src/services/lab.ts` | Scenario/fleet run, lifecycle, chống run đồng thời | Synthetic scenarios, một process |
| MQTT clients | `src/client/simulator.ts` | Client synthetic và observer | Credential sinh theo run, không là identity 5G |
| Aedes broker | `src/backend/src/infra/broker.ts` | Broker in-process; CONNECT/PUBLISH/SUBSCRIBE/forward hooks | Listener ngẫu nhiên `127.0.0.1`, đóng sau request |
| Policy/rate | `src/backend/src/services/policy.ts` | Identity/status/topic decision, static ACL shadow, rate counter | Rule threshold; không ML/attack attribution |
| SQLite | `src/backend/src/infra/database.ts`, `repositories/repository.ts` | devices, decisions, alerts, audit, runs | Local prototype store; chưa đánh giá concurrency/production durability |
| Scenario config | `config/lab.ts` | threshold 5, window 3,000 ms, burst 8, fleet sizes | Cấu hình lab; không phải thông số nhà máy |
| QA | `src/backend/tests/`, `src/frontend/tests/`, `config/playwright.config.ts` | Unit/integration/E2E source | Có test files không chứng minh đã chạy pass |

Next.js App Router là framework route/page của dự án [R48]; MQTT.js làm client [R49]; Aedes là broker [R50]; SQLite dùng API của Node `node:sqlite` [R51].

## 3. Sơ đồ luồng hiện tại

```mermaid
sequenceDiagram
    actor Operator
    participant UI as React dashboard
    participant Route as Next route + controller
    participant Lab as Lab service
    participant Mqtt as MQTT.js simulator
    participant Aedes as Aedes localhost broker
    participant Policy as Policy hooks
    participant Observer as MQTT.js observer
    participant SQLite
    Operator->>UI: chọn scenario / thao tác thiết bị
    UI->>Route: GET/POST JSON
    Route->>Lab: Zod validated operation
    Lab->>SQLite: mở run record (running)
    Lab->>Aedes: tạo broker/listener loopback theo lượt
    Mqtt->>Aedes: CONNECT
    Aedes->>Policy: preConnect: MQTT 5, clean session, no Will
    Policy-->>Aedes: đạt điều kiện / đánh dấu protocol violation
    Aedes->>Policy: authenticate: username, Client ID, credential, registry/status
    Policy-->>Aedes: CONNECT allow/deny + reason + CONNACK
    Mqtt->>Aedes: PUBLISH / SUBSCRIBE
    Aedes->>Policy: authorize theo status/topic/action
    Policy-->>Aedes: allow/deny + reason
    Aedes-->>Observer: telemetry được forward
    Observer-->>Lab: xác nhận delivery bằng run/device/sequence/topic
    Lab->>SQLite: lưu decisions, alerts, run completed/failed
    Route-->>UI: result + overview
    UI-->>Operator: record, trạng thái, evidence
```

`broker.ts` hiện sử dụng Aedes `preConnect`, `authenticate`, `authorizePublish`, `authorizeSubscribe`, `authorizeForward`; subscriber quan sát chỉ được forward topic `plant/`. CONNECT được quyết định tự động, không có người duyệt thủ công. Giao diện hiển thị reason cụ thể cho các từ chối thuộc trial; ma trận và giới hạn xem tại [Kiểm duyệt CONNECT](../06_Kiem_chung/03_MQTT_CONNECT_Authorization_Review.md). Allowed publish tính rate và lưu `windowStartAt`; alert được tạo khi observed > threshold; ngưỡng không tự chặn client. `staticAcl` là shadow calculation trên cùng request, không phải broker thứ hai.

## 4. API routes và data model

Contract hiện hành là [API contract thực tế](../05_Thiet_ke_ky_thuat/06_API_Contract_Actual.md). Những điểm chính:

- `POST /api/lab`: `bootstrap`, `run`, `fleet`; `GET /api/lab` trả overview, `?view=export` trả JSON export.
- `POST /api/devices`: register/status; `GET /api/devices` list/filter.
- `POST /api/policies`: cập nhật quyền publish.
- `GET /api/decisions`: history, filter theo device/run/action/result/search và khoảng ISO UTC.
- `GET /api/alerts`, `POST /api/alerts`: list/ack; `GET /api/audit`: thay đổi quản trị.
- SQLite table: `devices`, `decisions`, `alerts`, `audit`, `runs`. Run record lưu `startedAt`, `completedAt`, status, scenario IDs, decision count hoặc null khi run fail trước khi có đầy đủ result, và error class không gồm message.
- JSON export bao gồm config, source/baseline, manifest (app/revision nếu cung cấp, Node/platform, broker/protocol/QoS, environment, counts), run records và overview. CPU/RAM/operator/transport/repetitions phải nhập vào note bổ sung.

## 5. Ranh giới an ninh và giới hạn triển khai

`src/backend/src/middleware/local.ts` chỉ cho host localhost/127.0.0.1; POST cần cùng origin, JSON và `X-CellGuard: lab`. Đây **không phải đăng nhập/authorization account**. Không expose port, reverse proxy ra Internet hoặc dùng như admin console production; demo cũng không cấu hình TLS.

Credential là ngẫu nhiên theo run, database chứa telemetry metadata/decision. SQLite ghi audit actor `local-operator` nhưng không xác thực danh tính người vận hành. Zone là nhãn logic, không phải vị trí radio. Broker được khởi tạo/đóng mỗi lượt; session revocation giữa các run, cache hoặc persistent sessions trong production chưa được mô hình hóa.

NIST SP 800-207 và NISTIR 8259A định hướng policy/IoT capability, nhưng không có nghĩa prototype triển khai đủ Zero Trust hoặc baseline [R02, R04]. ITU-T Y.4228 có thể dùng để rà requirements của IIoT; không tuyên bố compliance [R43].

## 6. Các nội dung ngoài MVP cần được kiểm chứng trước khi mở rộng

1. Thử backend outage/no-match/retry behavior trên broker/version cụ thể.
2. Kiểm tra revoke/session/subscription tồn tại, cache và restart.
3. Thêm user discovery có consent; xác nhận workflow và hiểu alert.
4. So sánh theo run/scenario với labels khóa trước, raw data và repetitions.
5. Nếu có 5G lab được phép, tách test radio/registration/network QoS khỏi app MQTT authorization; không phát sóng nếu chưa có quyền.
6. Trước deployment thực, bổ sung identity/admin auth, TLS, secret management, operational safety, backup/retention và review threat model.

