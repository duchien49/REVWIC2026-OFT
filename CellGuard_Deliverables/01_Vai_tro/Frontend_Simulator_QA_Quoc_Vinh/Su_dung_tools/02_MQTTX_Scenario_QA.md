# Công cụ M4 — MQTTX, simulator và QA scenarios

## MQTTX manual smoke test
MQTTX là GUI client để tạo connection, subscribe và publish [R29].

1. Tạo profile connection tới broker local.
2. Dùng client ID/credential test, không credential thật.
3. Tạo subscriber cho topic allow.
4. Publish message normal, xác nhận nhận được.
5. Thử topic deny và subscription ngoài quyền.
6. Chụp broker log, API decision và MQTTX result.
7. Ghi profile/version/QoS/time trong test note.

## Simulator scenario runner
Dùng Python/Paho hoặc công cụ nhóm đã chốt. Scenario config cần id, device, action, topic, rate, duration, expected result, label, run id, cleanup. Không tạo burst lớn hoặc chạy ngoài broker lab.

## QA matrix tối thiểu
| Case | Setup/action | Expected |
|---|---|---|
| normal | active, allowed topic, expected rate | allow, no alert |
| unknown | identity chưa registry | deny |
| revoked | identity revoked | deny |
| topic violation | active, forbidden topic | deny + reason |
| rate deviation | rate vượt threshold | alert có evidence |
| service outage | policy API down/timeout | broker deny theo config |
| update policy | admin đổi allow thành deny | audit + enforcement mới |

Lưu kết quả thô theo run id. Đừng sửa nhãn sau khi xem detector output; expected result phải được chốt trước.
Nguồn: [MQTTX](../../../02_References/Reference_Register.md#r29), [Paho](../../../02_References/Reference_Register.md#r15).