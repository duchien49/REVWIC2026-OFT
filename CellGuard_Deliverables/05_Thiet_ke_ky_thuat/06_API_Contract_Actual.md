# API contract hiện hành của demo CellGuard

**Source of truth:** `src/backend/src/api/controller.ts`, `src/backend/src/schemas/input.ts`, `src/backend/src/dto/contracts.ts`, rà soát 19/12/2026. Đây là API nội bộ của prototype, không phải API EMQX/FastAPI.

## 1. Guard và response chung

- Host phải là `localhost` hoặc `127.0.0.1`; giới hạn request chỉ cho lab local.
- GET không cần header lab nhưng chỉ cho host local.
- POST cần Origin trùng host, `Content-Type: application/json`, header `X-CellGuard: lab`, body tối đa 2,048 bytes.
- Zod validate operation/query. Error trả JSON `{ "error": "..." }` với status 4xx/503.
- Đây không phải tài khoản admin, session auth hay production control; UI header không phải security boundary đủ để expose qua Internet.

## 2. Routes

| Method/path | Input/filter | Kết quả |
|---|---|---|
| `GET /health` | none | `{storage, api, broker, environment}`; broker thường `on-demand`, không phải service thường trực |
| `GET /api/lab` | none | `Overview`: devices, decisions gần nhất, alerts, audit, stats |
| `GET /api/lab?view=export` | none | JSON export gồm source/baseline/config/manifest/runs và full overview |
| `POST /api/lab` | `bootstrap`, `run`, `fleet` | `ResponseData`: events của thao tác và overview |
| `GET /api/devices` | page + search | `{items,total}` |
| `POST /api/devices` | `register` hoặc `status` operation | response sau khi Lab xử lý |
| `POST /api/policies` | `policy` operation | update quyền publish/version + overview |
| `GET /api/decisions` | page, result, action, deviceId, runId, from/to, search | `{items,total}`; from/to phải đồng thời và UTC ISO |
| `GET /api/alerts` | page, result=open/closed/all, search | `{items,total}` gồm ruleId, observed, runId, timestamp/windowStartAt, state |
| `POST /api/alerts` | `ack` operation | xác nhận cảnh báo, không tự chặn thiết bị |
| `GET /api/audit` | page, search | `{items,total}` |

## 3. Operation schemas

### Lab

```json
{"type":"bootstrap"}
{"type":"run","deviceId":"AGV-01","scenario":"normal"}
{"type":"fleet","size":30}
```

`scenario` thuộc `normal`, `unknown`, `invalid`, `wrong_topic`, `subscribe`, `burst`; fleet size là 30/50/100 theo `config/lab.ts`.

### Devices/policy/alert

```json
{"type":"register","id":"GW-42","kind":"Gateway","zone":"A"}
{"type":"status","deviceId":"AGV-01","status":"quarantined","version":1}
{"type":"policy","deviceId":"AGV-01","publish":false,"version":1}
{"type":"ack","id":123}
```

Allowed device kinds: `AGV`, `Gateway`, `Sensor`; zones: `A`, `B`, `C`; status: `active`, `quarantined`, `revoked`. Status/policy updates dùng `version` optimistic concurrency.

## 4. Decision/evidence semantics

- Decision fields gồm `id`, `runId`, `timestamp`, `deviceId`, `scenario`, `action`, `topic`, `version`, `result`, `reason`, `expected`, `baseline`, `latencyMs`, `observed`, `delivered`, và publish `windowStartAt` nếu có.
- `latencyMs` đo elapsed quanh hàm policy evaluate, không phải network/5G end-to-end.
- `observed` đếm các publish được phép của cùng device trong cửa sổ trượt; alert khi `observed > threshold`. Rule alert không drop/block publish.
- `windowStartAt` giúp UI truy vấn evidence qua nhiều run; alerts cũ không có mốc sẽ chỉ truy vấn cùng run và bị đánh dấu giới hạn.
- `delivered` được quyết định qua observer match run/device/sequence/topic; PUBACK đơn lẻ không được coi là subscriber delivery evidence.
- Run `failed` được export để lỗi không biến mất khỏi dataset; failure type là error class, không phải message/stack trace.

## 5. Không nhầm với API đề xuất cũ

Prototype **không có** `/internal/mqtt/authenticate`, `/internal/mqtt/authorize`, FastAPI endpoint, EMQX HTTP authorizer hoặc API cho broker gọi network service. Authorization chạy trong Aedes hook trong cùng process. Các contract đó có thể dùng nếu về sau chọn broker/service khác, nhưng phải được thiết kế/test lại theo đúng phiên bản.

Nguồn stack: [Next.js App Router R48](../03_So_khao/02_References/Reference_Register.md#r48), [MQTT.js R49](../03_So_khao/02_References/Reference_Register.md#r49), [Aedes R50](../03_So_khao/02_References/Reference_Register.md#r50), [Node SQLite R51](../03_So_khao/02_References/Reference_Register.md#r51).

