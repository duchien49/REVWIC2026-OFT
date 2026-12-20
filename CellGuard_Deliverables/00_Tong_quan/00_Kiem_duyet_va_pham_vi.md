# 00 — Biên bản kiểm duyệt và phạm vi nghiên cứu

**Ngày kiểm tra nguồn công khai: 14/12/2026.** Tài liệu kế hoạch CellGuard được xem là đầu vào để rà soát; yêu cầu hiện tại của nhóm là thẩm quyền cho phân công và định dạng đầu ra.

## 1. Các điểm đã cập nhật

| Bản làm việc cũ | Kết luận | Áp dụng |
|---|---|---|
| Ghi 04 sinh viên, M1–M4 là bốn người | Không còn đúng | Hiền Đức kiêm M1+M2; Nguyễn Trọng M3; Quốc Vinh M4 |
| Lịch bắt đầu từ 11/12 | Một số mốc đã qua | Lập lại từ 14/12 đến hạn 31/12/2026 |
| Ưu tiên nhiều cho PoC | Có thể lệch trọng tâm sơ loại | Hồ sơ tối đa 5 trang; demo/PoC không bắt buộc, 5 điểm; tập trung problem/user evidence, 5G fit và feasibility [R01] |
| Khẳng định nhà máy có vấn đề | Chưa có user evidence | Giữ là giả thuyết đến khi có phỏng vấn/nguồn phù hợp |
| Zero Trust như bảo mật toàn mạng 5G | Ranh giới sai | CellGuard xử lý identity/quyền tầng thiết bị, app, broker; không thay 5G Core [R02, R05] |
| Bất thường đồng nghĩa tấn công | Không suy luận được | Gọi deviation/policy violation; alert cần rule, ngưỡng, evidence, timestamp |
| EMQX HTTP authz có cho mọi edition | Chưa xác minh | Kiểm tra version/edition/license, chain và deny khi lỗi/no-match [R16–R19] |
| “AI phát hiện tấn công” | Chưa có dữ liệu/nhãn | MVP dùng luật minh bạch và scenario synthetic |
| KPI định trước như kết quả | Chưa đo | Phân biệt mục tiêu nội bộ với kết quả/chuẩn ngành |

## 2. Câu hỏi nghiên cứu

**RQ1.** Trong kịch bản MQTT mô phỏng, policy identity và allowlist topic được broker thực thi chính xác đến đâu?

**RQ2.** Khi bổ sung luật phát hiện sai lệch hành vi đã định nghĩa, hệ thống tạo bao nhiêu TP/FP/FN/TN so với static ACL trong cùng kịch bản?

**RQ3.** Chi phí luồng quyết định là bao nhiêu về decision latency, detection latency và tài nguyên trong cấu hình lab được công bố?

Chỉ kết luận cho PoC, giao thức, dữ liệu và môi trường đã mô tả; không suy rộng cho mọi nhà máy, mạng 5G thương mại hay mọi loại tấn công.

## 3. Phát biểu vấn đề — mẫu chờ xác minh

> Trong [loại môi trường/người dùng đã xác minh], [nhóm người dùng] cần [công việc cụ thể] nhưng gặp [khó khăn có bằng chứng]. Nhóm kiểm tra liệu nguyên mẫu quản lý định danh thiết bị, thực thi quyền MQTT và cảnh báo sai lệch có giải thích có đáp ứng scenario đã xác định hay không, đồng thời đo độ trễ và chặn nhầm.

Trước khi phỏng vấn, chỉ dùng như **giả thuyết**, không viết thành kết quả.

## 4. Phạm vi

**Trong phạm vi demo hiện có:** thiết bị MQTT giả lập/lab; application identity; state/publish policy; Aedes broker hooks là enforcement; Next.js route/controller + TypeScript policy; rule-based rate alert; SQLite decision/audit/run records; React dashboard; static ACL shadow comparison. FastAPI/EMQX/Mosquitto là phương án nghiên cứu cũ/chưa tích hợp. 5G thực/testbed chỉ được thử khi có quyền và ghi nhãn chính xác.

**Ngoài phạm vi:** thay thế 5G AKA/SIM/5G Core/firewall/NAC/SIEM/OT platform; đọc SUPI/S-NSSAI/DNN hoặc dữ liệu nhà mạng khi chưa được cấp; tác động PLC/SCADA/dây chuyền; tự cô lập production; claim phát hiện mọi tấn công/production performance; quét, khai thác, gây nhiễu hoặc tạo tải lên hệ thống thật.

## 5. Nguyên tắc chất lượng

1. Tách tiêu chuẩn, tài liệu kỹ thuật, bài báo, bằng chứng người dùng và claim nhà cung cấp.
2. Với claim chính ghi nguồn, loại nguồn, ngày truy cập, cách áp dụng và giới hạn.
3. Phân biệt **đã đọc**, **đã chạy**, **đã đo**, **được người dùng xác nhận**.
4. Không suy diễn từ phỏng vấn định tính ra tỷ lệ toàn thị trường.
5. Gắn nhãn dữ liệu synthetic/public/lab-permitted/operational-permitted.
6. Lưu cấu hình, commit, scenario, seed, máy chạy và raw results.
7. Khi thiếu bằng chứng, ghi “chưa xác minh” cùng bước kiểm tra tiếp theo.
