# Rà soát mức độ sẵn sàng dự thi CellGuard

Phạm vi rà soát gồm nội dung hồ sơ, cách trình bày và tính nhất quán của thông tin hiển thị. Đây là rà soát tài liệu và nội dung nguồn giao diện. Chưa chạy ứng dụng, chưa kiểm chứng kết quả thực nghiệm hoặc kiểm tra hồ sơ đã gửi trên portal.

## Ưu tiên trước khi nộp

| Mức | Phát hiện | Việc cần làm |
| --- | --- | --- |
| Cao | `03_So_khao/00_Submission_Status_17-12.md` còn ghi chưa có runtime, source và thông tin trường, trong khi `07_Ho_so_du_thi/02_Submission_Checklist.md` đã ghi UTH và repo có prototype. | Chốt một bản trạng thái hiện hành, đánh dấu mục đã có và mục cần xác nhận. Giữ tài liệu cũ làm lịch sử nếu cần. |
| Cao | Chưa thấy bản WIC-02 đã dàn trang theo mẫu nộp trong thư mục hồ sơ được rà soát. Bản thuyết minh hiện là Markdown. | Chuyển sang Word/PDF theo mẫu BTC, tối đa 5 trang kể cả bìa. Kiểm tra đủ trường, thành viên, nhóm chủ đề, 5 từ khóa và một câu giá trị đề xuất. |
| Cao | `04_Nghien_cuu/01_Evidence_Register.md` ghi chưa có bằng chứng phỏng vấn; nguồn công khai chỉ cho thấy bối cảnh. | Nếu có trao đổi thực tế, bổ sung ghi chú ẩn danh và đồng thuận. Nếu chưa có, giữ người dùng và nhu cầu ở mức giả thuyết. Phỏng vấn không bắt buộc. |
| Cao | `src/frontend/src/entities/competition.ts` dùng câu “Đã chạy kiểm soát MQTT”, trong khi bản thuyết minh nói chưa có execution record xác nhận cho commit nộp. | Sửa câu thành mô tả phạm vi prototype, hoặc gắn kết quả đã xác nhận và phiên bản tương ứng. Không suy từ mã nguồn sang kết quả chạy. |
| Cao | `03_So_khao/01_Rubric_traceability.md` và bản thuyết minh ghi vai trò 5G còn là giả thuyết. | Làm nổi bật điều kiện chọn 5G, phương án thay thế, chi phí và phép đo dự kiến. Không dùng số liệu localhost làm số liệu mạng vô tuyến. |
| Vừa | Mục tác động xã hội, hòa nhập và bền vững chủ yếu là dự kiến. | Nêu người hưởng lợi, cách đo thời gian xử lý, khả năng dùng bằng bàn phím và chi phí vận hành. Ghi rõ đâu là mục tiêu chưa đo. |
| Vừa | `02_Responsible_AI_IP_Data.md` còn các dòng cần thành viên xác nhận công cụ, ngày và phần việc. | Bổ sung khai báo AI, đóng góp thực tế, nguồn hình ảnh và giấy phép. Đối chiếu với công việc từng người trước khi ký. |
| Vừa | [Demo Guide](../05_Project_Documentation/Demo_Guide.md) đã có nhưng chưa thấy video trình diễn hoặc biên bản diễn tập trong danh mục đã rà soát. | Nếu nộp video 2–3 phút, ghi hình sau khi diễn tập, chuẩn bị bản dự phòng và phân vai trả lời. Demo là tùy chọn ở sơ loại. |

## Trình tự đề xuất

1. Nhóm trưởng đối chiếu thông tin đội và biểu mẫu trên portal, chốt người chịu trách nhiệm nộp.
2. Cả đội chốt nội dung, rà nguồn trích dẫn và phân biệt kết quả đã xác nhận với dự kiến.
3. Dàn trang WIC-02, xác nhận khai báo AI và quyền sử dụng tài liệu.
4. Diễn tập phần trình bày, lưu bản nộp cuối và biên nhận.

## Đối chiếu thể lệ

Trang [REV WIC](https://revwic.vn/) công bố nhận hồ sơ sơ loại đến 31/12/2026, đội 2–5 sinh viên, thuyết minh Word/PDF tối đa 5 trang. Demo/PoC không bắt buộc ở sơ loại. Cần kiểm tra các trường và yêu cầu thực tế trên portal khi nộp. Trang thể lệ công khai đã được đối chiếu, biểu mẫu đăng nhập chưa được xác minh.
