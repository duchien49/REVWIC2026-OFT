# M3 theory 2 — Policy engine và enforcement
NIST SP 800-207 phân biệt PE/PA/PEP [R02]. **PE** đánh giá request/context; **PA** truyền quyết định; **PEP** chặn/cho phép tới resource; **PIP** cung cấp identity/state/policy.
Mô hình tham chiếu PE/PA/PEP giúp tách policy decision khỏi enforcement [R02]. Trong demo hiện hành, Next.js route/controller gọi Lab service và Aedes hooks gọi TypeScript policy function trong cùng process; không có FastAPI callback/remote authorization service. Nếu broker sau này chỉ nhận ACL đã đồng bộ, cần mô tả là policy push/sync thay vì request-time decision.
## Evaluation order
1. Parse/validate action/topic.
2. Lookup identity; unknown → deny.
3. Check active/revoked state; inactive → deny.
4. Load policy cho subject/action/resource.
5. Evaluate deny/conditions theo precedence đã định nghĩa.
6. Không có allow rule hợp lệ → deny.
7. Create decision id/reason/policy version; audit.
8. Return response đúng broker contract.
Đây là design proposal; precedence phải được chốt và test, không wildcard default allow.
## Failure modes
Backend unavailable/timeout/500; malformed input; DB/cache stale; policy update delay; retry/duplicate; another authorizer allows after ignore. EMQX HTTP authz trả allow/deny/ignore; non-200/204 có thể ignore và chain tiếp. Cần terminal deny và test chain [R17–R18]. Mosquitto Dynamic Security quản lý ACL trong broker, không gọi FastAPI mỗi request [R20].
## Decision record
Giữ decision_id, request_id, device, action, resource, result, reason_code, policy_id/version, timestamp, latency. Không đưa stack trace hoặc secret ra MQTT client.
