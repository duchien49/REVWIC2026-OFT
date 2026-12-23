# Rà soát chất lượng cuối kỳ CellGuard 5G

## 1. Tổng quan

Mốc đối chiếu là commit `601fd2cd7230c89456fa5f536f694ac6d64501f0` trên nhánh `hduc` khi bắt đầu. Các sửa đổi của lượt này nằm trong tài liệu và chưa được commit. Không thay đổi mã ứng dụng, cấu hình, script hay bài kiểm thử.

Hồ sơ hiện có bản Markdown, bản Word dự thảo và thông tin OFT Team gồm Lê Hiền Đức, Nguyễn Đình Minh Trọng. Tên hiển thị là CellGuard 5G, định danh hiện có là `CellGuard5G`. Nhóm xác nhận chưa phỏng vấn hoặc khảo sát doanh nghiệp. Vai trò 5G và tác động thực tế còn là giả thuyết cần kiểm chứng.

Theo [tài liệu kiến trúc](../03_System_Architecture/Current_Architecture.md), prototype dùng Next.js, React, TypeScript, MQTT.js, Aedes và SQLite trong mô phỏng localhost với dữ liệu tổng hợp. Phạm vi mô tả gồm phân quyền MQTT theo danh tính và topic, cảnh báo theo luật. Tích hợp 5G Core, SIM/AKA, mạng vô tuyến và OT production chưa được xác nhận trong triển khai hiện hành. Không xem cảnh báo theo luật là kết quả phát hiện tấn công bằng AI/ML. Các mô tả này dựa trên tài liệu, chưa được xác minh bằng chạy ứng dụng.

## 2. Vấn đề đã sửa

- Đồng bộ tên hiển thị, tên thành viên và trạng thái chờ xác nhận trong tài liệu dự thi và hành chính.
- Thay các tham chiếu thư mục cũ trong báo cáo sẵn sàng bằng đường dẫn hiện hành.
- Phân biệt bản hiện hành với tài liệu lịch sử, cập nhật phân vai trình bày ở mức đề xuất.
- Cập nhật báo cáo tổ chức tài liệu theo các thay đổi của PR #4 và bổ sung danh mục URL ngoài cần xác minh.
- Chỉnh mục lục, đối chiếu liên kết Markdown và cập nhật checklist theo các nhóm công việc.

## 3. Vấn đề chưa sửa

- Chưa xác định nguyên nhân sáu trường hợp timeout được nêu trong yêu cầu, tình trạng kết thúc E2E hoặc kết quả kiểm thử tích hợp MQTT. Không có thay đổi kỹ thuật hay kết quả chạy để so sánh trước và sau.
- Đã đối chiếu các đường dẫn trong công cụ tạo Word. Dòng lưu trỏ tới `CellGuard_Deliverables/07_Ho_so_du_thi/WIC-02-OFT-Team-DRAFT.docx`, đúng vị trí bản dự thảo hiện có. Chưa chạy công cụ tạo lại tài liệu.
- Bản Word vẫn là dự thảo. Chưa kết xuất để xác nhận số trang, bố cục và khả năng đọc. Thuộc tính Word lưu sẵn ghi 3 trang, chưa đủ để xác nhận bản in.
- Bản Word và Markdown dùng thứ tự trích dẫn khác nhau. Cần đối chiếu từng nguồn khi chốt bản cuối.

## 4. Kết quả kiểm tra thực tế

| Hạng mục | Kết quả | Ghi chú |
| --- | --- | --- |
| Liên kết Markdown nội bộ | Đã kiểm tra | 78 tệp, 387 liên kết cục bộ, 59 tham chiếu fragment; không thấy đích hỏng theo kiểm tra đường dẫn, tiêu đề và ID. |
| Word dự thảo | Đã đọc thông tin hành chính | Có 9 mục và tên hai thành viên. Số trang hiển thị và bố cục chưa được xác minh. |
| Sáu trường hợp timeout trong `evidence.test.ts` | Chưa thực hiện | Chưa xác minh nguyên nhân hoặc kết quả. |
| Kết thúc E2E | Chưa thực hiện | Chưa có log hoặc mã thoát. |
| MQTT integration | Chưa thực hiện | Chưa có kết quả chạy được xác nhận. |
| Typecheck, format check, production build | Chưa thực hiện | Không ghi PASS khi chưa chạy. |

Môi trường rà soát tài liệu là Windows NT 10.0.26100.0, PowerShell 7.7.0. Không ghi nhận môi trường chạy kiểm thử ứng dụng vì các kiểm thử đó chưa được thực hiện.

## 5. Placeholder và thông tin còn thiếu

Trong bản Word, các ghi chú chờ hoàn thiện gồm

- `[Xác nhận nhóm chủ đề theo portal]`
- `[Bổ sung liên kết được phép chia sẻ và xác nhận quyền truy cập trước khi nộp.]`
- `[Xác nhận cách kiểm tra phần đóng góp.]`
- `[Xác nhận nguồn cụ thể, công cụ khác, quyền sử dụng và cách kiểm tra.]`

Ngày, nơi ký và người đại diện còn để trống. Bản Markdown dùng `[PENDING CONFIRMATION]` cho các mục chờ xác nhận.

Trong Markdown, nhóm chủ đề và cách kiểm tra phần AI hỗ trợ vẫn mang trạng thái chờ xác nhận. Xem [checklist](../06_WIC_Submission/Submission_Checklist.md) và [khai báo AI](../06_WIC_Submission/Responsible_AI_and_Data.md).

## Ghi nhận về bằng chứng nghiên cứu

[Sổ bằng chứng](../02_Research/Evidence_Register.md) ghi E06 chưa có phỏng vấn. E08 là các ví dụ công khai, E09 là ý kiến được báo chí tường thuật. [Tổng quan thị trường](../02_Research/Vietnam_Market_and_Evidence.md) không cung cấp khảo sát đại diện cho nhu cầu của người dùng CellGuard. Không suy rộng các ví dụ thành kết quả xác nhận nhu cầu hoặc hiệu quả.

Chưa đánh giá chuyên sâu các đặc tả kỹ thuật hoặc xác minh rủi ro kỹ thuật trong lượt này. Nếu nhóm lập sổ rủi ro, mỗi mục nên ghi người phụ trách, bằng chứng, mức ưu tiên và trạng thái xác nhận.

## 6. Rủi ro còn lại

| Mức | Rủi ro | Xử lý cần xác nhận |
| --- | --- | --- |
| P0 | Thiếu xác nhận trường chủ đề, nội dung cuối và chữ ký theo yêu cầu portal. | Nhóm trưởng đối chiếu portal và hoàn thiện hồ sơ trước khi nộp. |
| P0 | Chưa xác nhận bản Word đáp ứng giới hạn trang và bố cục. | Kết xuất bản cuối và kiểm tra đủ trang, bìa, trích dẫn. |
| P1 | Chưa có kết quả kiểm tra kỹ thuật cho mốc nộp. | Người phụ trách ghi kết quả thực tế, môi trường, commit và lỗi còn mở. Đây là việc kiểm soát chất lượng của nhóm. |
| P1 | Chưa xác nhận nhu cầu người dùng và hiệu quả trên mạng 5G thực. | Giữ các phát biểu ở mức giả thuyết và kế hoạch đo. |
| P1 | Khai báo AI và quyền sử dụng tài sản còn thiếu xác nhận. | Hai thành viên đối chiếu phần việc, công cụ và nguồn thực tế. |
| P2 | Video và minh chứng bổ sung chưa được xác nhận. | Chuẩn bị nếu nhóm quyết định nộp kèm. |

## 7. Nhóm trưởng cần xác nhận

- Tên nhóm chủ đề, thông tin liên hệ và điều kiện đăng ký trên portal.
- Đóng góp, công cụ AI, cách kiểm tra và quyền sử dụng nguồn bên thứ ba của từng thành viên.
- Bản Word cuối, chữ ký, giới hạn trang và quyền chia sẻ minh chứng.
- Kết quả kiểm tra thực tế nếu nhóm dùng kết quả đó trong hồ sơ.

## 8. Danh sách trước khi nộp

- [ ] P0 — Đối chiếu thông tin portal và chốt bản WIC-02.
- [ ] P0 — Kiểm tra bản kết xuất, hoàn tất chữ ký và khai báo theo yêu cầu chính thức.
- [ ] P1 — Đối chiếu trích dẫn giữa Word và Markdown, xác nhận quyền chia sẻ.
- [ ] P1 — Bổ sung biên bản kiểm tra kỹ thuật có commit, môi trường và kết quả thực tế. Mẫu ghi nhận tối thiểu gồm hạng mục, thời điểm, trạng thái, mã thoát và vị trí log.
- [ ] P1 — Xác nhận khai báo AI và dữ liệu với hai thành viên.
- [ ] P2 — Hoàn thiện video trình bày nếu nộp kèm.
- [ ] Lưu bản đã nộp và biên nhận sau khi portal xác nhận.
