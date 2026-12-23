# 03 — Phương pháp nghiên cứu, thực nghiệm, chỉ số và đạo đức

## 1. Hai nhánh bằng chứng

### A. Xác minh vấn đề

Phỏng vấn khám phá bán cấu trúc người vận hành IT/OT, kỹ sư mạng công nghiệp, system integrator, chuyên gia bảo mật hoặc người triển khai 5G riêng.

- Tìm hiểu workflow, trách nhiệm, sự cố, biện pháp hiện tại, ràng buộc và quyền dữ liệu.
- Mục tiêu 3–8 cuộc trao đổi khám phá; không đại diện thống kê.
- Ghi mã ẩn danh, vai trò chung, ngày, consent, ý chính và quote chỉ khi được phép.
- Không hỏi mật khẩu, khóa, SIM data, IP nội bộ, sơ đồ mạng, logs hoặc thông tin nhạy cảm.
- Xin phép riêng nếu ghi âm/chụp; hạn chế quyền truy cập/xóa theo thỏa thuận.
- Không dùng lời một người như yêu cầu phổ quát.

### B. Đánh giá lab

1. Chốt broker/version, máy/OS, số simulator, QoS, cửa sổ rate, ngưỡng.
2. Tạo scenario có nhãn: valid publish, topic ngoài quyền, unknown identity, revoked, rate spike, normal edge case.
3. Định nghĩa ground truth trước khi chạy; đó là nhãn của bộ scenario, không phải thế giới thực.
4. Baseline A: static ACL. B: CellGuard policy + rule-based alert. Giữ scenario/tải/máy như nhau.
5. Chạy tối thiểu 10 lần/scenario nếu có thời gian; nếu ít hơn, báo số thật.
6. Lưu raw CSV/JSON, logs đã làm sạch, config, commit.
7. Tính metric từ raw data; báo mẫu số/công thức; median/P95 nếu mẫu đủ.
8. Rà false positives và false negatives thủ công.

## 2. Scenario khởi đầu

| ID | Kỳ vọng | Scenario | Evidence |
|---|---|---|---|
| S0 | Allow, không alert | Active device đúng topic/rate | Broker result, event, decision |
| S1 | Deny | Unknown client | Connect result + reason |
| S2 | Deny | Device/credential revoked | Connect result + registry |
| S3 | Deny | Topic ngoài allowlist | Broker result + policy |
| S4 | Alert | Rate vượt ngưỡng | count/window/threshold |
| S5 | Không false alert | Burst hợp lệ trong profile | label + monitor result |
| S6 | Audit | Admin đổi policy, lặp request | before/after + decision |
| S7 | Deny theo config | API lỗi/timeout/500 | Broker chain result |

S7 quan trọng với EMQX vì ignore có thể chuyển tiếp authorizer kế tiếp. Chỉ kết luận fail-closed sau khi broker từ chối trong cấu hình thực tế [R17–R18].

## 3. Metric

Positive là scenario gắn nhãn vi phạm theo test oracle đã công bố.

- **TP:** vi phạm có nhãn và phát hiện; **FP:** normal nhưng phát alert.
- **TN:** normal và không alert; **FN:** vi phạm nhưng không phát hiện.
- **Precision = TP / (TP + FP).**
- **Recall = TP / (TP + FN).**
- **F1 = 2 × Precision × Recall / (Precision + Recall).**
- **False positive rate = FP / (FP + TN).** Không nhầm với tỷ lệ mọi event bị alert.
- **Policy enforcement correctness:** case broker xử lý đúng / tổng case có expected result.
- **Decision latency:** PE nhận request đến response.
- **Detection latency:** event vi phạm đầu tiên đến lúc alert tạo.
- **Enforcement delay:** policy/revoke update đến lúc broker áp dụng; ghi cache/refresh.
- **Throughput/overhead:** msg/s, CPU, RAM trong cấu hình/tải đã nêu.

Metric phân loại tham khảo scikit-learn [R23]. Chọn/report measures có mục đích và giới hạn theo NIST SP 800-55 Vol.1 [R10].

## 4. Không đặt kết quả trước khi đo

Không hứa FPR <5%, 100% accuracy, latency thấp hoặc scale 1000 thiết bị trước khi có số liệu. Tách mục tiêu test nội bộ khỏi kết quả/chuẩn ngành; báo cả metric bất lợi. Tập synthetic nhỏ làm metric bất ổn; không suy rộng production. Ghi config, repetitions, biến thiên; median/P95 không thay mô tả mẫu.

## 5. Rủi ro và kiểm soát

| Rủi ro | Kiểm soát |
|---|---|
| Giả định sai về nhu cầu | Phỏng vấn, lưu counter-evidence, sửa statement |
| 5G chỉ là từ khóa | Use-case rationale, đối chứng, ghi môi trường |
| Nhầm subscriber auth với application identity | Tách trust boundary; đối chiếu 3GPP/NIST [R02, R05] |
| Bất thường gọi là attack | Gọi deviation/policy violation; analyst review |
| Synthetic labels thiên lệch | Scenario registry, seed, nêu synthetic |
| Chặn nhầm ảnh hưởng OT | Lab only; production cần human approval [R06] |
| Lộ dữ liệu | Consent, ẩn danh, thu payload tối thiểu |
| Vendor claim coi như benchmark độc lập | Ghi tự công bố và giới hạn |
| Đồng hồ/đếm không nhất quán | Timer monotonic, cùng process; ghi run/timezone |
| Broker lỗi nhưng chain mở quyền | Explicit terminal deny; thử 500/timeout/no-match [R17–R18] |

## 6. Ethics, safety, responsible AI

Ưu tiên dữ liệu synthetic/public có quyền sử dụng. Không dùng operational data, network identity, ảnh/phỏng vấn nếu chưa được phép. Không chạy trên production, PLC, thiết bị bên ngoài hay public broker. Không thêm ML khi thiếu dữ liệu phù hợp; nếu thêm phải nêu nguồn/nhãn/bias/false alert/human review. Alert cần device, rule, evidence, threshold, timestamp và cách xử lý. Quarantine trong PoC chỉ là trạng thái lab.