# M4 theory 2 — Simulator, scenarios và ground truth

## Mục đích simulator
Sinh dữ liệu lặp lại, có nhãn và an toàn để kiểm tra logic. Simulator không đại diện đầy đủ thiết bị công nghiệp hay mạng radio. Ghi synthetic rõ trong UI/report.

## Scenario definition
Mỗi scenario cần:
- id/name, mục tiêu kiểm tra;
- device identity/role/status;
- topic/action;
- message rate/payload schema;
- duration, warm-up, seed;
- expected broker result;
- expected alert/label;
- cleanup/stop behavior.

### Scenario đã có trong demo

`config/lab.ts` định nghĩa `normal`, `unknown`, `invalid`, `wrong_topic`, `subscribe`, `burst`; burst hiện là 8 publish, cửa sổ 3 giây, cảnh báo khi observed > 5. Các ca revoked/quarantine và policy update thực hiện bằng thao tác UI trên thiết bị; service outage/malformed request chưa phải scenario demo hoàn chỉnh. Đọc `src/backend/src/infra/broker.ts` và [Scenario Matrix](../../../06_Kiem_chung/01_Scenario_Matrix.md) trước khi ghi expected outcome.

Tách stimulus khỏi oracle: simulator tạo hành động; test oracle đánh giá outcome. Tránh tự gắn label dựa trên output của chính detector đang đo.

## Ground truth
Ground truth của PoC là expected result từ scenario definition/policy. Đây là nhãn kiểm thử, không phải nhãn sự cố ngoài thực tế. Giữ trace giữa scenario id, event id, decision id, alert id và run id.

## Baseline fairness
Chạy cùng scenario, tốc độ, thiết bị mô phỏng, broker, host và duration cho static ACL và CellGuard. Lặp lại; random seed nếu có biến thiên; ghi warm-up và reset state. Không so run trên máy/điều kiện khác mà không giải thích.

Dashboard hiện tính aggregate trên các quyết định đã tích lũy trong SQLite; so sánh đó chưa được stratify theo run hoặc scenario và static ACL là shadow calculation, không phải broker thứ hai. Không dùng số trên dashboard làm kết quả benchmark có kiểm soát.

## Negative/edge cases
- Burst normal gần ngưỡng.
- Topic hợp lệ nhưng device revoked.
- Subscribe wildcard rộng.
- API chậm hoặc mất kết nối.
- Duplicate/retry/reconnect.
- Data invalid/malformed.
Mục tiêu là phát hiện false positives và fail-open/closed, không chỉ demo happy path.

Nguồn lý thuyết: survey IoT access control mô tả xác thực, authorization, policy management và audit là các phần liên quan, đồng thời nhấn mạnh tính dị thể [R46](../../../03_So_khao/02_References/Reference_Register.md#r46). Khung IIoT manufacturing ITU-T Y.4228 có yêu cầu quản lý policy truy cập dịch vụ [R43](../../../03_So_khao/02_References/Reference_Register.md#r43). Những nguồn này định hướng thiết kế; chúng không xác nhận hiệu quả CellGuard.
