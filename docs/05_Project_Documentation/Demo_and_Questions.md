# Demo script 2–3 phút và câu hỏi phản biện

## Demo script dự kiến

**0:00–0:20 — Nêu bài toán**  
“CellGuard kiểm tra identity và quyền giao tiếp MQTT cho thiết bị IIoT mô phỏng. Tập trung ở application/broker layer; không thay 5G Core.”

**0:20–0:40 — Bối cảnh và giới hạn**  
“Nguồn công khai có deployment 5G Private tại một nhà máy Việt Nam; đó là context triển khai, không phải bằng chứng mọi nhà máy có cùng vấn đề. Pain point cụ thể đang được xác minh.” Cite [R12].

**0:40–1:20 — Happy path**  
Chọn device active; publish allowed topic; hiện decision allow, policy/reason id, audit record.

**1:20–1:50 — Vi phạm policy**  
Publish/subscribe topic ngoài quyền hoặc dùng unknown/revoked identity; hiển thị deny có reason. Nếu chưa có broker integration chạy, trình bày flow diagram và ghi rõ mô phỏng backend; không giả làm kết quả broker.

**1:50–2:15 — Behavior rule**  
Chạy rate scenario có nhãn; hiện count/window/threshold và alert. Nói rõ rule deviation không tự chứng minh attack.

**2:15–2:40 — Đo và roadmap**  
Cho thấy baseline static ACL, scenario matrix, metric cần đo. Nêu những gì còn phải kiểm chứng và kế hoạch 30–90 ngày.

## Không đưa vào demo

- Real factory data, subscriber identifiers, private network logs.
- Credentials hoặc dashboard access.
- Claim “AI detects attacks”, production-grade, universal 5G security.
- Thông số performance chưa đo.

## Câu hỏi phản biện và câu trả lời khung

**Tại sao cần 5G?**  
Chỉ có giá trị nếu use case có yêu cầu mobility/coverage/private network/QoS được xác minh. CellGuard không tự làm 5G security; so sánh transport và ghi nhãn lab rõ.

**5G Core đã có bảo mật rồi, CellGuard làm gì thêm?**  
3GPP định nghĩa security của 5G System. CellGuard nghiên cứu identity/application authorization và behavior metadata trên MQTT; không thay AKA/Core controls [R05].

**Khác Nozomi/Claroty/Cisco/Forescout ở đâu?**  
Các nhà cung cấp đã công bố visibility/anomaly features. CellGuard là prototype học thuật hẹp để đánh giá per-device topic policy + explainable rules so với static ACL, không cạnh tranh quy mô thương mại [R38–R41].

**Đã xác nhận nhu cầu với người dùng chưa?**  
Trả lời đúng trạng thái thực tế. Trong workspace hiện chưa có interview notes. Nếu chưa có, nói đây là problem hypothesis dựa trên public context và xác định phỏng vấn là next validation step.

**Tại sao rule-based, không ML?**  
MVP chưa có dữ liệu đại diện/nhãn đủ chất lượng; rule minh bạch và scenario synthetic dễ đánh giá. ML chỉ cân nhắc khi có dataset/ethics/validation phù hợp.

**False positive xử lý thế nào?**  
Alert có rule/evidence/threshold; người vận hành xem xét. Production block không thuộc MVP.

**Nếu authz API lỗi thì sao?**  
Behavior phụ thuộc broker/version/config. Team cấu hình explicit failure handling/no-match deny và kiểm tra chain, cache, session trước khi claim fail-closed [R17–R18].

**Có dùng mạng 5G thật không?**  
Trả lời đúng testbed/transport thực tế. UERANSIM/Open5GS là software testbed; Wi-Fi/IP run không chứng minh radio performance [R34–R35].

**Đo hiệu quả bằng gì?**  
Policy correctness, precision/recall/FPR trên labeled scenarios, latency, resource overhead, static ACL baseline và giới hạn mẫu [R10, R23].

**Dữ liệu và AI được quản lý ra sao?**  
Nêu synthetic/public source, consent, anonymization, AI use log, third-party/license attribution; không đưa secrets vào demo [R01].

## Phân vai trình bày đề xuất

- Lê Hiền Đức: vấn đề, lý do xem xét 5G, phạm vi và hồ sơ.
- Nguyễn Đình Minh Trọng: giới thiệu phần triển khai và luồng dữ liệu.
- Xác nhận phân vai trước buổi trình bày [PENDING CONFIRMATION].
- Một người trả lời cuối cho mỗi câu hỏi; các thành viên khác bổ sung theo phần sở hữu.