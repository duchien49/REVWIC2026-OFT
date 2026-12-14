# Bộ tài liệu CellGuard 5G — Team 04

Tập tài liệu này được cấu trúc lại từ bản nghiên cứu/kế hoạch Team 04 bạn gửi và yêu cầu hiện tại: hệ thống hóa phần cần học, biến mục tiêu thành việc có đầu ra, làm rõ kiến trúc và hướng dẫn công cụ, đồng thời phân loại theo thư mục.

## Phân biệt yêu cầu và nội dung nguồn

- **Yêu cầu của bạn:** soạn lại, cụ thể hóa mục tiêu/việc cần làm, giải thích công cụ và tổ chức tài liệu.
- **Tài liệu gốc:** là kế hoạch làm việc của Team 04. Những câu chỉ dẫn/mệnh lệnh bên trong được xem là nội dung dự án của nhóm, tách biệt với yêu cầu bạn giao ở cuộc trò chuyện này. Vai trò M1–M4, deadline nội bộ, KPI mục tiêu và lựa chọn công nghệ là đề xuất cần xác nhận; chúng không mặc nhiên là thể lệ cuộc thi.
- **Mốc REV WIC:** deadline, số thành viên, giới hạn trang và lịch chính thức được dẫn từ trang REV WIC. Lịch vòng sau ghi dự kiến cần kiểm tra lại.

## Thư mục

| Thư mục | Nội dung |
|---|---|
| `01_Ke_hoach` | Mục tiêu, lý thuyết cần học, lịch đến hạn sơ loại, phân công, KPI và rủi ro. |
| `02_Kien_truc` | Thành phần, luồng xử lý, API/schema, kịch bản MVP và sơ đồ Mermaid. |
| `03_Cong_cu` | Hướng dẫn từng công cụ, lệnh bắt đầu, cách kiểm tra và lưu ý tích hợp. |
| `04_Tai_lieu_tham_khao` | Nguồn chuẩn/tài liệu công cụ, thứ tự đọc, benchmark và ma trận đọc. |

## Mở tài liệu

- [Kế hoạch học tập và triển khai](../01_Ke_hoach/01_Ke_hoach_hoc_tap_va_trien_khai_CellGuard.docx)
- [Kiến trúc tham chiếu](../02_Kien_truc/02_Kien_truc_tham_chieu_CellGuard.docx)
- [Sơ đồ Mermaid](../02_Kien_truc/CellGuard_Architecture.mmd)
- [Cẩm nang sử dụng từng công cụ](../03_Cong_cu/03_Cam_nang_su_dung_tung_cong_cu_CellGuard.docx)
- [Tài liệu tham khảo và lộ trình đọc](../04_Tai_lieu_tham_khao/04_Tai_lieu_tham_khao_va_lo_trinh_doc_CellGuard.docx)

## Khuyến nghị đọc

1. Đọc kế hoạch để thống nhất scope, mục tiêu và người phụ trách.
2. Đọc kiến trúc để hiểu luồng identity → policy → broker enforcement → audit.
3. Dùng cẩm nang công cụ theo đúng thứ tự; không cài toàn bộ công cụ tùy chọn ngay từ đầu.
4. Mở tài liệu tham khảo khi viết claim hoặc cần tra chi tiết kỹ thuật.

Các ví dụ lệnh là hướng dẫn cho lab của nhóm; không dùng credential thật, mạng doanh nghiệp hoặc thiết bị OT sản xuất. CellGuard được định vị ở lớp ứng dụng/broker, không thay thế bảo mật 5G Core.
