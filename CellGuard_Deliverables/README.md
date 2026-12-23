# CellGuard 5G — bộ tài liệu nghiên cứu và triển khai

**Team 04 · phiên bản 2.4 · rà soát 23/12/2026**

**Cơ sở đào tạo:** Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh (UTH). **Lĩnh vực CellGuard:** an ninh mạng và kỹ thuật dữ liệu cho IIoT trong bối cảnh 5G riêng.

Bộ tài liệu chuyển hóa kế hoạch CellGuard thành mục tiêu, lý thuyết, nhiệm vụ, hướng dẫn công cụ và bằng chứng cần bàn giao. Tất cả file trong thư mục này là Markdown.

## Thành viên và trách nhiệm

- **Hiền Đức — Trưởng nhóm, M1 + M2:** quản lý dự án, nghiên cứu/threat model, kiến trúc, lập luận 5G, tổng hợp hồ sơ.
- **Nguyễn Trọng — M3 Backend/Data:** API, registry, policy engine, MQTT broker, dữ liệu và audit.
- **Quốc Vinh — M4 Frontend/Simulator/QA:** giao diện, mô phỏng, kịch bản, kiểm thử và bằng chứng.
- Nhóm có 3 người, trong giới hạn 2–5 thành viên công bố cho REV WIC 2026 [R01]. Không tự điền tên thành viên đã nghỉ.

## Đọc theo thứ tự

1. [Kiểm duyệt phạm vi và giả định](00_Tong_quan/00_Kiem_duyet_va_pham_vi.md)
2. [Kế hoạch nước rút 17–31/12 và snapshot 19/12](00_Tong_quan/01_Ke_hoach_va_dau_ra.md)
3. [Kiến trúc hiện hành theo repository](00_Tong_quan/02_Kien_truc_hien_hanh.md); [bản kiến trúc tham chiếu cũ](00_Tong_quan/02_Kien_truc_va_luong_du_lieu.md) được giữ làm lịch sử.
4. [Phương pháp, KPI và đạo đức](00_Tong_quan/03_Phuong_phap_va_danh_gia.md)
5. Học theo vai trò: [Hiền Đức](01_Vai_tro/Leader_Hien_Duc/README.md), [Nguyễn Trọng](01_Vai_tro/Backend_Data_Nguyen_Trong/README.md), [Quốc Vinh](01_Vai_tro/Frontend_Simulator_QA_Quoc_Vinh/README.md).
6. [Giải pháp hiện có và đóng góp](00_Tong_quan/04_Existing_Solutions_and_Contribution.md).
7. [Hướng dẫn phỏng vấn và evidence log](00_Tong_quan/05_Interview_guide_va_evidence.md).
8. [Thuật ngữ](00_Tong_quan/06_Glossary.md).
9. [Trạng thái gói sơ loại — snapshot 17/12](03_So_khao/00_Submission_Status_17-12.md) và [đối chiếu rubric](03_So_khao/01_Rubric_traceability.md).
10. [Bộ hồ sơ WIC](07_Ho_so_du_thi/README.md), gồm [thuyết minh nghiên cứu](07_Ho_so_du_thi/01_Thuyet_minh_y_tuong.md) và checklist; file ý tưởng cũ ở `03_So_khao` được giữ làm snapshot lịch sử/không dùng nếu trái với bản hiện hành.
11. [Tuyên bố AI/IP/dữ liệu](03_So_khao/02_Responsible_AI_IP_Data.md).
12. [Evidence register](04_Nghien_cuu/01_Evidence_Register.md), [related work](04_Nghien_cuu/02_Related_Work_Matrix.md), [M1/M2 literature review và câu hỏi nghiên cứu](04_Nghien_cuu/03_M1_M2_Literature_Review_va_Question_Matrix.md), [kế hoạch outreach/phỏng vấn](04_Nghien_cuu/04_Outreach_Plan_va_Mau_phong_van.md), [bối cảnh 5G-IIoT Việt Nam](04_Nghien_cuu/05_Vietnam_5G_IIoT_Market_and_Evidence.md).
13. [Requirements](05_Thiet_ke_ky_thuat/01_Requirements_and_Acceptance.md), [threat model](05_Thiet_ke_ky_thuat/02_Threat_Model.md), [broker ADR](05_Thiet_ke_ky_thuat/03_ADR_001_Broker_and_Enforcement.md), [API contract](05_Thiet_ke_ky_thuat/04_API_Contract.md).
14. [Scenario matrix](06_Kiem_chung/01_Scenario_Matrix.md), [demo/Q&A](06_Kiem_chung/02_Demo_Script_va_QA.md), và [kiểm duyệt CONNECT/lý do từ chối](06_Kiem_chung/03_MQTT_CONNECT_Authorization_Review.md).
15. [Danh mục nguồn và lộ trình đọc](03_So_khao/02_References/Reference_Register.md), [lộ trình đọc](03_So_khao/02_References/Reading_Roadmap.md).
16. [Snapshot tiến độ M4 Quốc Vinh](01_Vai_tro/Frontend_Simulator_QA_Quoc_Vinh/04_Tien_do_M4_2026-12-19.md).

## Cách dùng

Mã [R01], [R02]… trỏ tới danh mục tài liệu tham khảo. Ưu tiên tiêu chuẩn và nguồn chính thức cho lý thuyết; vendor docs mô tả chức năng do nhà cung cấp công bố; bài báo chỉ dùng cho claim đã đọc/kiểm tra. Nội dung ghi **giả thuyết** chưa phải kết luận. Tài liệu design/role cũ có thể mô tả phương án FastAPI/EMQX/Paho; demo code hiện hành là Next.js/React/MQTT.js/Aedes/SQLite/Playwright. Dùng [kiến trúc hiện hành](00_Tong_quan/02_Kien_truc_va_luong_du_lieu.md) và [thuyết minh nghiên cứu](07_Ho_so_du_thi/01_Thuyet_minh_y_tuong.md) làm bản đang cập nhật. Bộ tài liệu nội bộ không thay thế biểu mẫu/thông báo mới nhất của BTC; trước khi nộp hãy kiểm tra [REV WIC 2026](https://revwic.vn/).
