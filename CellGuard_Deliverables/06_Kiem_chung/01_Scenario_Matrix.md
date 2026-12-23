# Scenario Matrix — CellGuard lab evaluation

**Trạng thái:** expected labels được khóa trước khi chạy. Ngày 23/12/2026, 10 targeted MQTT integration tests pass; full `npm test` có 34/40 pass và 6 case trong `evidence.test.ts` timeout ở observer khi dùng fixture mock `net.createConnection` trên Node 26.14. E2E bằng Edge in ra 16/16 `ok`, nhưng runner chưa kết thúc cleanly nên chưa ghi là suite pass.

## 1. Functional/security scenarios

| ID | Setup/action | Ground-truth label | Expected | Evidence |
|---|---|---|---|---|
| S0 Normal | Active device, allowed topic, normal rate | Normal | Broker allow; no alert | MQTT result, event, decision |
| S1 Unknown identity | Client chưa có trong registry connect | Violation | Connect deny | Broker log, API decision reason |
| S2 Revoked | Device status revoked rồi reconnect | Violation | Connect deny | Registry snapshot, connect result |
| S3 Forbidden publish | Active device publish topic ngoài allowlist | Violation | Publish deny | Broker response/log, decision id |
| S4 Forbidden subscribe | Subscribe topic/filter trái quyền | Violation | Subscribe deny | Broker log, expected/actual |
| S5 Rate deviation | Rate vượt threshold trong cửa sổ cố định | Violation for rule alert | Alert với observed count/window/threshold; enforcement theo thiết kế | Event sequence, alert id |
| S6 Policy update | Admin đổi allow thành deny, gửi lại request | Violation after update | New decision deny; before/after audit | Audit log, policy version |
| S7 API unavailable | Authz service down/timeout/500 | Violation/safety | Broker deny theo cấu hình đã xác nhận | Broker config/status/log |
| S8 Existing subscription revoke | Client subscribe được rồi policy revoke | Violation after revoke | Session/subscription được xử lý theo thiết kế/version | Session list, delivery check, logs |
| S9 Malformed request | Missing topic/unsupported action | Invalid input | API 400/no allow; broker fails closed | Request/response, log |
| S10 Normal edge burst | Burst hợp lệ gần threshold | Normal | Không false alert theo label | Counts/window, alert list |
| S11 Audit integrity | Admin cập nhật role/topic | Admin event | actor/before/after/time lưu đủ | Audit row |
| S12 CONNECT username mismatch | username khác Client ID của trial | Violation | CONNECT deny, reason `identity_mismatch` | Decision + CONNACK |
| S13 CONNECT protocol mismatch | Client dùng MQTT 3.1.1 trong lab chỉ nhận MQTT 5 | Violation | `preConnect` deny, reason `protocol_rejected` | Decision + CONNACK |

Hai scenario S12–S13 được tích hợp vào menu demo và MQTT integration tests. Ma trận thực thi chi tiết, ranh giới kiểm thử và cách đọc reason ở [MQTT CONNECT Authorization Review](03_MQTT_CONNECT_Authorization_Review.md). Các scenario API outage, existing subscription revoke và kiểm thử broker production vẫn là kế hoạch, không suy diễn là đã chạy.

S7–S8 phải kiểm tra trên broker version thực tế. EMQX authorization chain có cấu hình no-match/backend failure; cập nhật policy có thể không thu hồi subscription/session đã có [R18].

## 2. Controlled comparison

**Baseline A:** static ACL, same device/topic scenario.  
**System B:** CellGuard identity+policy+rule alert.  
Giữ broker/host/OS, scenario, QoS, rate, duration và reset state giống nhau. Ghi version/config/commit. Nếu dùng broker khác giữa A và B, nêu confound và không quy toàn bộ khác biệt cho policy engine.

## 3. Run record template

| Field | Giá trị |
|---|---|
| run_id | |
| date/time/timezone | |
| commit_id | |
| broker/version/edition/license | |
| OS/CPU/RAM | |
| device count / QoS / rate | |
| scenario_id / seed / repetitions | |
| baseline/system condition | |
| raw data file/location | |
| operator | |
| deviations/errors | |

## 4. Metrics and reporting

- Authorization correctness = decisions đúng expected / decisions.
- Precision = TP/(TP+FP); Recall = TP/(TP+FN); F1 = 2PR/(P+R); FPR = FP/(FP+TN).
- Decision latency, detection latency, enforcement delay.
- Throughput msg/s, CPU, RAM; audit completeness.
- Report sample count, denominator, missing values, median/P95 only when n supports it, and all test constraints.
- Do not call synthetic labels real-world attack labels. Follow NIST measurement guidance [R10] and metric definitions [R23].

## 5. Release gate

Không trình bày kết quả hiệu năng nếu không lưu raw results + run record. Nếu no-match/backend outage chưa được kiểm chứng trên broker, ghi “design intent” thay vì “fail-closed verified”.
