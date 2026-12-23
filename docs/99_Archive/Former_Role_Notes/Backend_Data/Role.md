# Vai trò M3 — Backend/Data Engineer

## Mục tiêu
Cung cấp policy decision service có thể kiểm tra, dữ liệu phục vụ audit và API ổn định cho simulator/dashboard. Demo hiện viết bằng TypeScript/Next.js, Aedes, MQTT.js, Zod và SQLite; FastAPI/Paho/EMQX docs là lựa chọn tham khảo, không phải code đang chạy.

## Ownership
- API contract, validation, error format.
- Device registry, policy evaluation, decision/audit persistence.
- Broker enforcement hooks và decision/run record.
- Schema/migrations, synthetic seed data, local setup.
- Logs/metrics cần cho QA.

## Acceptance criteria
- Unknown/revoked identity bị deny.
- Allowed topic allow; topic ngoài quyền deny.
- Publish lẫn subscribe được kiểm tra.
- No-match/exception path được kiểm tra với Aedes hiện tại; chưa claim fail-closed cho EMQX/Mosquitto hoặc broker thật.
- Decision có request id, reason, policy version, timestamp, latency.
- Secret không xuất hiện response/log/repository.
- Dashboard API có giới hạn/paging hợp lý.
- Setup và dependency/version được ghi.

## Phối hợp
Chốt API/data contract với M4 trước UI. Cung cấp sample JSON. Báo Hiền Đức tradeoff/giới hạn broker. Quốc Vinh cung cấp scenario và evidence logs.
