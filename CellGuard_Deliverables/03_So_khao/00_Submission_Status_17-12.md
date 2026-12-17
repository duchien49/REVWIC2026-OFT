# Trạng thái gói sơ loại — 17/12/2026

Còn 14 ngày tới hạn 31/12. Đây là trạng thái trong workspace; không khẳng định công việc ngoài workspace chưa được nhóm làm. REV WIC cho phép dữ liệu công khai/tổng hợp/mẫu; PoC không bắt buộc vòng 1 [R01].

## Đã soạn trong workspace

- [x] Bộ tài liệu phân loại theo vai trò, lý thuyết, công cụ.
- [x] Kiểm duyệt phạm vi/giả định; phân biệt identity app với 5G subscriber/core security.
- [x] Kiến trúc tham chiếu và luồng MQTT/policy/audit.
- [x] Nguồn lý thuyết, công cụ và vendor prior-art có phân loại loại nguồn.
- [x] Bản thuyết minh ý tưởng dự thảo.
- [x] Rubric traceability.
- [x] Evidence register, related-work matrix, consent/interview guide.
- [x] Tổng quan lý thuyết/câu hỏi nghiên cứu/ma trận đo lường cho Hiền Đức M1+M2.
- [x] Mẫu mời và kịch bản phỏng vấn trung tính, hướng dẫn consent và biểu mẫu evidence.
- [x] Requirements, threat model, broker ADR, API contract.
- [x] Scenario matrix, demo script, Q&A và roadmap cập nhật 17–31/12.
- [x] Kiểm tra liên kết nội bộ và anchor tham khảo.

## Cần nhóm xác nhận trước khi gửi

| Hạng mục | Trạng thái trong workspace | Hành động |
|---|---|---|
| Tên trường và nhóm chủ đề theo form | Chưa có trong nguồn đầu vào | Điền đúng portal, không suy đoán |
| Tên/role/đăng ký 3 thành viên | Roles đã cập nhật; portal chưa kiểm tra | Đối chiếu spelling, eligibility, contact |
| User interviews | Chưa có notes trong workspace | Nếu đã phỏng vấn, thêm evidence có consent; nếu chưa, dùng public/synthetic và nêu hạn chế |
| Pain point đã xác nhận | Chưa thấy primary evidence | Giữ là hypothesis |
| Broker version/edition/license | Chưa có runtime/code trong workspace | Chốt trước phát triển; không chặn proposal |
| Kết quả PoC/metrics | Chưa có raw results trong workspace | Không ghi performance claim |
| AI use declaration | Có mẫu, chưa biết nhóm dùng tool nào | Thành viên ghi đúng tool/task/review |
| Third-party IP/licenses | Chưa có source repository | Khi có code/assets, ghi package version/license |
| Dàn trang theo form BTC | Bản hiện tại là Markdown | So khớp template/5 trang trước upload |
| Submission receipt | Chưa có | Lưu receipt và snapshot bản gửi |

## Chốt đầu việc của Hiền Đức ngày 17/12

- **Rubric:** đã kiểm tra lại tiêu chí chính thức và ánh xạ vào [rubric traceability](01_Rubric_traceability.md); vòng sơ loại có thể dùng dữ liệu công khai/tổng hợp/mẫu, và demo/PoC không bắt buộc [R01].
- **Use case:** đã chốt ở mức giả thuyết là telemetry MQTT chỉ đọc của AGV/gateway; không có lệnh điều khiển, không tuyên bố đã có user validation.
- **Phân vai:** Hiền Đức M1+M2, Nguyễn Trọng M3 Backend/Data, Quốc Vinh M4 Frontend/Simulator/QA đã được ghi đồng bộ.
- **Phỏng vấn:** tài liệu mời và interview guide đã sẵn sàng tại [Outreach plan](../04_Nghien_cuu/04_Outreach_Plan_va_Mau_phong_van.md), nhưng chưa có bằng chứng đã gửi lời mời hoặc đã phỏng vấn. Hiền Đức cần tự gửi, xin consent và cập nhật log sau sự kiện thật.

## Nghiên cứu M1/M2 vừa bổ sung

[Literature review và question matrix](../04_Nghien_cuu/03_M1_M2_Literature_Review_va_Question_Matrix.md) xác định RQ/SQ, giả thuyết chưa kiểm chứng, cơ sở NIST/3GPP/OASIS, metric, đóng góp khả thi và giới hạn phát biểu. Đây là rapid scoped review, không tự nhận là systematic review. Bài R13 vẫn ở trạng thái metadata-only cho tới khi đọc toàn văn.

## Ưu tiên còn lại

1. Điền trường/topic group và xác minh đăng ký thành viên.
2. Từ 17–21/12, liên hệ người dùng/chuyên gia; ghi evidence hoặc xác nhận không kịp.
3. Từ 19–23/12, rà broker/API assumptions; không để việc này trì hoãn proposal.
4. 24–28/12, review rubric, claim, citations, impact, ethics và limits.
5. 29–30/12, khóa nội dung, đối chiếu form, nộp và lưu receipt; 31/12 là buffer.

## Phân định đầu ra

Markdown là source nội dung nội bộ. Portal BTC yêu cầu file theo biểu mẫu/định dạng đang công bố; nhóm cần kiểm tra page limit và declarations trước khi upload [R01].
