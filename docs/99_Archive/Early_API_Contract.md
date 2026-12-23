# LƯU TRỮ — API contract đề xuất cho adapter EMQX

> **Contract này chưa được triển khai trong repository hiện tại.** Demo dùng Next.js API + Aedes in-process, không có FastAPI HTTP authn/authz endpoint. Xem [API contract hiện hành](../04_System_Design/API_Contract.md) trước khi đọc phần dưới.

Contract này là đề xuất nội bộ; tên endpoint không phải EMQX API. Adapter ánh xạ request/response theo đúng version broker.

## 1. Internal authorization request

POST /internal/mqtt/authorize

~~~json
{
  "request_id": "req-20261217-0001",
  "client_id": "sensor-a",
  "username": "sensor-a",
  "action": "publish",
  "topic": "plant/zone-a/sensor-a/telemetry",
  "qos": 1,
  "retain": false,
  "timestamp": "2026-12-17T10:00:00Z"
}
~~~

Action chỉ là publish/subscribe; topic bắt buộc; client_id/topic được validate. Không gửi password/token trong authorization request hay log. EMQX template có thể gửi field tên clientid; adapter map sang client_id.

## 2. Internal decision response

~~~json
{
  "result": "deny",
  "reason_code": "topic_not_allowed",
  "decision_id": "dec-20261217-0042",
  "policy_id": "pol-device-topic-v1",
  "policy_version": 3
}
~~~

Backend giữ reason/evidence. Adapter chỉ trả field broker hỗ trợ; không tiết lộ policy nội bộ cho client không tin cậy.

## 3. EMQX HTTP authorization adapter

Tài liệu EMQX Enterprise hiện hành mô tả authz result HTTP 200 JSON allow/deny/ignore; 204 là allow; status khác là ignore [R17]. Vì vậy internal deny phải map thành HTTP 200 JSON result deny; không trả 403 và nghĩ broker sẽ deny theo format hiện tại. Backend outage được xử lý bằng authorization failure settings/chain theo version [R18]. Dùng POST; dùng HTTPS ngoài môi trường tin cậy; kiểm tra đúng placeholders.

## 4. Authentication riêng biệt

POST /internal/mqtt/authenticate kiểm tra credential và active state lúc connect. Response phụ thuộc broker/version [R16]. Authn thành công không cấp mọi quyền topic. Revoke phải xét session/subscription đã có.

## 5. Admin/query routes

| Method/path | Purpose | Control |
|---|---|---|
| GET /health | readiness | không secret |
| POST /api/devices | đăng ký/cập nhật lab identity | admin auth + audit |
| GET /api/devices | query có paging | bỏ credential fields |
| POST /api/policies | tạo/sửa policy | validation + before/after audit |
| GET /api/alerts | danh sách rule alerts | paging/filter |
| GET /api/decisions | giải thích decision | fields hạn chế, paging |
| GET /api/audit | xem admin changes | role hạn chế |

## 6. Error model

- 400 malformed/invalid field; không evaluate policy.
- 401/403 admin authn/authz failure.
- 404 không tìm thấy admin resource.
- 409 duplicate id/state conflict.
- 429 optional rate limit management API.
- 500/503 backend error; broker failure handling được cấu hình riêng.
- Response có request_id khi phù hợp; logs redact secrets.
