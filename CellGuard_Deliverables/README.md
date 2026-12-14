# CellGuard 5G — bộ tài liệu nghiên cứu và triển khai

**Team 04 · phiên bản 2.0 · rà soát 14/12/2026**

Bộ tài liệu chuyển hóa kế hoạch CellGuard thành mục tiêu, lý thuyết, nhiệm vụ, hướng dẫn công cụ và bằng chứng cần bàn giao. Tất cả file trong thư mục này là Markdown.

## Thành viên và trách nhiệm

- **Hiền Đức — Trưởng nhóm, M1 + M2:** quản lý dự án, nghiên cứu/threat model, kiến trúc, lập luận 5G, tổng hợp hồ sơ.
- **Nguyễn Trọng — M3 Backend/Data:** API, registry, policy engine, MQTT broker, dữ liệu và audit.
- **Quốc Vinh — M4 Frontend/Simulator/QA:** giao diện, mô phỏng, kịch bản, kiểm thử và bằng chứng.
- Nhóm có 3 người, trong giới hạn 2–5 thành viên công bố cho REV WIC 2026 [R01]. Không tự điền tên thành viên đã nghỉ.

## Đọc theo thứ tự

1. [Kiểm duyệt phạm vi và giả định](00_Tong_quan/00_Kiem_duyet_va_pham_vi.md)
2. [Kế hoạch 14–31/12](00_Tong_quan/01_Ke_hoach_va_dau_ra.md)
3. [Kiến trúc và luồng dữ liệu](00_Tong_quan/02_Kien_truc_va_luong_du_lieu.md)
4. [Phương pháp, KPI và đạo đức](00_Tong_quan/03_Phuong_phap_va_danh_gia.md)
5. Học theo vai trò: [Hiền Đức](01_Vai_tro/Leader_Hien_Duc/README.md), [Nguyễn Trọng](01_Vai_tro/Backend_Data_Nguyen_Trong/README.md), [Quốc Vinh](01_Vai_tro/Frontend_Simulator_QA_Quoc_Vinh/README.md).
6. [Giải pháp hiện có và đóng góp](00_Tong_quan/04_Existing_Solutions_and_Contribution.md).
7. [Hướng dẫn phỏng vấn và evidence log](00_Tong_quan/05_Interview_guide_va_evidence.md).
8. [Thuật ngữ](00_Tong_quan/06_Glossary.md).
9. [Danh mục nguồn](02_References/Reference_Register.md) và [lộ trình đọc](02_References/Reading_Roadmap.md).

## Cách dùng

Mã [R01], [R02]… trỏ tới danh mục tài liệu tham khảo. Ưu tiên tiêu chuẩn và nguồn chính thức cho lý thuyết; vendor docs mô tả tài liệu/chức năng do nhà cung cấp công bố; bài báo chỉ dùng cho claim đã đọc và kiểm tra. Nội dung ghi **giả thuyết** chưa phải kết luận. Bộ tài liệu nội bộ này không thay thế biểu mẫu/thông báo mới nhất của BTC; trước khi nộp hãy kiểm tra [REV WIC 2026](https://revwic.vn/).