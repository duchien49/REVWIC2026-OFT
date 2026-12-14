# M3 theory 3 — Data model, secrets và audit
## Data model
devices: identity/type/role/status/credential reference. policies: subject/action/resource/effect/condition/version/editor. events: scenario/run/device/time/topic/action/rate/label. decisions: request/result/reason/policy/latency. alerts: rule/evidence/status. audit_logs: actor/action/target/before-after/time.
Bắt đầu SQLite cho single-machine prototype; cân nhắc PostgreSQL khi concurrency, deployment hoặc role needs xuất hiện [R24–R25]. Dùng schema/migrations, constraints, UTC timestamps, seed data synthetic.
## Secrets and privacy
- Không commit .env thật, password, token, private key.
- Không lưu plaintext secret trong device table; dùng reference/hash tùy auth flow.
- Không log raw password/token/authorization header.
- Tách synthetic IDs khỏi participant/company identity.
- Chỉ thu payload khi thật cần; metadata đủ cho topic/rate rules.
## Audit
Audit phải trả lời ai làm gì, trên đối tượng nào, khi nào, kết quả/lý do và policy version. Admin update ghi before/after. Không claim tamper-proof nếu chỉ ghi DB thường.
Phân biệt event (quan sát), decision (policy result), alert (rule/threshold), incident/attack (sau điều tra). NISTIR 8259A nêu data protection/logical access/state awareness làm cơ sở suy nghĩ [R04].