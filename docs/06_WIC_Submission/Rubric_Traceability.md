# Đối chiếu hồ sơ với rubric REV WIC 2026

Rubric dưới đây được paraphrase từ trang chính thức, rà lại ngày 19/12/2026; kiểm tra lại form trước nộp [R01]. Trạng thái phản ánh artifacts nhìn thấy trong workspace, không phải đánh giá của giám khảo và không suy ra điểm.

| Tiêu chí | Trọng số | Section proposal | Bằng chứng hiện có | Trạng thái / hành động |
|---|---:|---|---|---|
| Vấn đề thực tiễn và bối cảnh Việt Nam | 15 | §1 | Bối cảnh Pegatron 2023, Toshiba 2026, VietnamNet về rào cản; có market/evidence review [R12, R42, R47] | Bối cảnh có nguồn; chưa chứng minh pain point cụ thể của một nhóm người dùng |
| Người dùng và evidence | 15 | §1 | Persona giả định, public context; workspace chưa có interview notes/consent | Còn thiếu primary user evidence; không thay bằng claim đã xác thực |
| Tác động xã hội, hòa nhập, bền vững | 15 | §5 | Benefit/accessibility/simulation hypotheses | Trung bình thấp; nêu người hưởng lợi, risk, cách đo |
| Giải pháp kỹ thuật và fit 5G | 15 | §3–4 | Có demo code Next.js/MQTT.js/Aedes và kiến trúc loopback; nêu so sánh có điều kiện Ethernet/Wi-Fi/4G/5G | Lý do 5G là giả thuyết; demo không dùng 5G; Chưa có kết quả thực nghiệm được xác nhận cho bản nộp |
| Sáng tạo/nguyên bản | 15 | §3 | Related-work matrix Nozomi/Claroty/Cisco/Forescout; đóng góp hẹp | Trung bình; đọc paper toàn văn trước novelty claim |
| Ethics, safety, responsible AI | 10 | §5–6 | Synthetic data, no-production testing, human review, declaration template | Khá; hoàn thiện form declaration/third-party credit |
| Plan, pitch, Q&A | 10 | §6 | Roadmap 30–90 ngày, owner trong plan | Khá; rehearsal và chọn người trả lời |
| Demo/PoC | 5 | Phụ lục tùy chọn | Source, simulator, dashboard và test files hiện diện trong repo; chưa có execution evidence được xác nhận trong lần review | Có thể dùng demo nếu team chạy/ghi raw evidence; PoC không bắt buộc sơ loại [R01] |

Website BTC nêu hồ sơ tối đa 5 trang, cho phép dùng dữ liệu công khai/tổng hợp/mẫu và demo/PoC không bắt buộc ở vòng 1 [R01]. Đừng xem trọng số là điểm dự báo; mục tiêu của bảng là phát hiện section thiếu.

## Checklist chốt hồ sơ

- [ ] Đối chiếu trường trên portal và xác nhận tên nhóm chủ đề [PENDING CONFIRMATION].
- [ ] Đối chiếu họ tên và thông tin liên hệ của hai thành viên trên portal.
- [ ] Nếu có phỏng vấn: ghi consent, anonymous code, ngày, role, quote permission.
- [ ] Nếu không có: giữ mô tả public evidence; không ghi “đã xác thực với người dùng”.
- [ ] Tách claim “5G Private đã triển khai ở một nhà máy” khỏi claim “mọi nhà máy cần CellGuard”.
- [ ] Có counterargument: commercial OT platforms exist.
- [x] Nêu logic so sánh Ethernet/Wi-Fi/5G theo use case; dữ liệu hiệu năng vẫn cần đo hoặc xác minh với người dùng.
- [ ] Lược proposal về giới hạn trang và template BTC.
- [ ] Đối chiếu bản cuối với thể lệ/biểu mẫu đang hiệu lực.
- [ ] Lưu version, ngày nộp và receipt.
