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

Tách stimulus khỏi oracle: simulator tạo hành động; test oracle đánh giá outcome. Tránh tự gắn label dựa trên output của chính detector đang đo.

## Ground truth
Ground truth của PoC là expected result từ scenario definition/policy. Đây là nhãn kiểm thử, không phải nhãn sự cố ngoài thực tế. Giữ trace giữa scenario id, event id, decision id, alert id và run id.

## Baseline fairness
Chạy cùng scenario, tốc độ, thiết bị mô phỏng, broker, host và duration cho static ACL và CellGuard. Lặp lại; random seed nếu có biến thiên; ghi warm-up và reset state. Không so run trên máy/điều kiện khác mà không giải thích.

## Negative/edge cases
- Burst normal gần ngưỡng.
- Topic hợp lệ nhưng device revoked.
- Subscribe wildcard rộng.
- API chậm hoặc mất kết nối.
- Duplicate/retry/reconnect.
- Data invalid/malformed.
Mục tiêu là phát hiện false positives và fail-open/closed, không chỉ demo happy path.