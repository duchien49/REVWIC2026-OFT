# M2 — Zero Trust, 5G, IoT/OT và threat model

## Kết quả học tập

Phân biệt 5G subscriber security với device/application security; ánh xạ PE/PA/PEP; xây asset/threat/policy/test matrix; nêu ranh giới OT; gắn claim với chuẩn phù hợp.

## 1. Zero Trust

NIST SP 800-207 mô tả ZTA với quyết định truy cập dựa trên subject, resource, policy và tín hiệu/context; vị trí mạng không đủ làm căn cứ tin cậy [R02].

- **Policy Engine (PE):** grant/deny/revoke theo policy.
- **Policy Administrator (PA):** đưa quyết định vào thực thi/quản lý session.
- **Policy Enforcement Point (PEP):** chặn/cho phép tới resource.
- **Policy Information Point:** registry, identity status, telemetry/context.

CellGuard: FastAPI là PE/PA; broker là PEP; registry/policy/event store cung cấp thông tin. Với Mosquitto Dynamic Security, broker enforce ACL đã sync, không hỏi PE online từng publish [R20].

## 2. Identity và authorization

Tách ba identity boundary: (1) SIM/USIM subscriber trong 5G; (2) device/app identity dùng MQTT/API; (3) user/admin identity đổi policy và xem audit.

Authentication trả lời ai/cái gì kết nối; authorization trả lời hành động nào trên resource nào được phép. MQTT QoS là delivery semantics, không phải quyền truy cập [R14, R16–R18]. Device ID tự nó không chứng minh phần cứng thật; provisioning/rotation là việc riêng.

## 3. IoT baseline

NISTIR 8259A liệt kê capability groups: identification, configuration, data protection, logical access, software update, state awareness, device security [R04].

| Capability | CellGuard consideration | Giới hạn |
|---|---|---|
| Identification | ID/credential riêng | Không chứng minh phần cứng nếu thiếu attestation |
| Configuration | Admin có quyền đổi policy | Cần actor/before-after audit |
| Data protection | TLS, bảo vệ secrets/logs | PoC không đồng nghĩa production key management |
| Logical access | Topic/API allowlist | Test publish lẫn subscribe |
| Software update | Roadmap | Ngoài MVP |
| State awareness | last_seen/auth state/alert | Chỉ metadata được phép |
| Device security | Firmware/hardware integrity | Không claim secure boot nếu chưa kiểm chứng |

## 4. 5G và OT

3GPP TS 33.501 là nguồn chuẩn về security architecture/procedures 5G System [R05]. GSMA FS.40 và ITU-T X.1818 hỗ trợ đọc vùng vận hành/ảo hóa/slicing/MEC/RAN [R07–R08]. CellGuard không triển khai lại 5G AKA, không mặc định truy cập subscriber context, không điều khiển RAN/Core.

NIST SP 800-82 Rev.3 hướng dẫn security OT [R06]. Vì availability/safety có thể ảnh hưởng quá trình vật lý, PoC chỉ chạy lab. Không chuyển monitoring thành automatic block production.

## 5. Threat modeling

1. Liệt kê assets: credentials, registry, policy, broker, API, dashboard, event/audit.
2. Vẽ data flow và trust boundaries.
3. Xác định actor/threat: unknown client, credential lộ trong lab, admin sai quyền, service outage.
4. Scenario: unknown identity; revoked client; unauthorized topic; rate deviation; policy API outage; admin policy change.
5. Mỗi scenario ghi prerequisite, action, impact, detection, response, test và residual risk.
6. ATT&CK ICS giúp phân loại threat idea nếu phù hợp; mapping không chứng minh lỗ hổng và không phải chỉ dẫn test ngoài lab [R09].
7. Kiểm tra false positive và hậu quả fail-open/fail-closed.

## 6. Alert giải thích được

Gồm rule id/name, device, action/topic đã lọc, timestamp, observed count, window, threshold, run id, confidence/limitations, status và analyst note. “Bất thường” là lệch profile/rule; “tấn công” cần điều tra và evidence mạnh hơn.

## Nguồn

[NIST SP 800-207](../../../../03_So_khao/02_References/Reference_Register.md#r02), [NISTIR 8259A](../../../../03_So_khao/02_References/Reference_Register.md#r04), [3GPP TS 33.501](../../../../03_So_khao/02_References/Reference_Register.md#r05), [NIST SP 800-82](../../../../03_So_khao/02_References/Reference_Register.md#r06), [ATT&CK ICS](../../../../03_So_khao/02_References/Reference_Register.md#r09).