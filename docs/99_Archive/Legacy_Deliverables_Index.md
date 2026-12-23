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

1. [Kiểm duyệt phạm vi và giả định](Scope_Review_2026-12.md)
2. [Kế hoạch nước rút 17–31/12 và snapshot 19/12](Plan_and_Deliverables_2026-12.md)
3. [Kiến trúc hiện hành theo repository](../03_System_Architecture/Current_Architecture.md); [bản kiến trúc tham chiếu cũ](Architecture_and_Data_Flow.md) được giữ làm lịch sử.
4. [Phương pháp, KPI và đạo đức](../01_Requirements/Method_and_Evaluation.md)
5. Học theo vai trò: [Hiền Đức](Former_Role_Notes/Project_Lead/Index.md), [Nguyễn Trọng](Former_Role_Notes/Backend_Data/Index.md), [Quốc Vinh](Former_Role_Notes/Frontend_QA/Index.md).
6. [Giải pháp hiện có và đóng góp](../02_Research/Existing_Solutions_and_Contribution.md).
7. [Hướng dẫn phỏng vấn và evidence log](../02_Research/Interview_Guide_and_Evidence.md).
8. [Thuật ngữ](../00_Project_Overview/Glossary.md).
9. [Trạng thái gói sơ loại — snapshot 17/12](Submission_Status_2026-12-17.md) và [đối chiếu rubric](../06_WIC_Submission/Rubric_Traceability.md).
10. [Bộ hồ sơ WIC](Previous_Submission_Index.md), gồm [thuyết minh nghiên cứu](../06_WIC_Submission/Proposal.md) và checklist; file ý tưởng cũ ở `03_So_khao` được giữ làm snapshot lịch sử/không dùng nếu trái với bản hiện hành.
11. [Tuyên bố AI/IP/dữ liệu](../06_WIC_Submission/Responsible_AI_and_Data.md).
12. [Evidence register](../02_Research/Evidence_Register.md), [related work](../02_Research/Related_Work_Matrix.md), [M1/M2 literature review và câu hỏi nghiên cứu](../02_Research/Literature_Review_and_Questions.md), [kế hoạch outreach/phỏng vấn](../02_Research/Outreach_and_Interview_Templates.md), [bối cảnh 5G-IIoT Việt Nam](../02_Research/Vietnam_Market_and_Evidence.md).
13. [Requirements](../01_Requirements/Requirements_and_Acceptance.md), [threat model](../04_System_Design/Threat_Model.md), [broker ADR](../04_System_Design/Architecture_Decision_001.md), [API contract](Early_API_Contract.md).
14. [Scenario matrix](../05_Project_Documentation/Scenario_Matrix.md), [demo/Q&A](../05_Project_Documentation/Demo_and_Questions.md), và [kiểm duyệt CONNECT/lý do từ chối](../05_Project_Documentation/Connection_Review.md).
15. [Danh mục nguồn và lộ trình đọc](../02_Research/Reference_Register.md), [lộ trình đọc](../02_Research/Reading_Roadmap.md).
16. [Snapshot tiến độ M4 Quốc Vinh](Former_Role_Notes/Frontend_QA/Progress_2026-12-19.md).

## Cách dùng

Mã [R01], [R02]… trỏ tới danh mục tài liệu tham khảo. Ưu tiên tiêu chuẩn và nguồn chính thức cho lý thuyết; vendor docs mô tả chức năng do nhà cung cấp công bố; bài báo chỉ dùng cho claim đã đọc/kiểm tra. Nội dung ghi **giả thuyết** chưa phải kết luận. Tài liệu design/role cũ có thể mô tả phương án FastAPI/EMQX/Paho; demo code hiện hành là Next.js/React/MQTT.js/Aedes/SQLite/Playwright. Dùng [kiến trúc hiện hành](Architecture_and_Data_Flow.md) và [thuyết minh nghiên cứu](../06_WIC_Submission/Proposal.md) làm bản đang cập nhật. Bộ tài liệu nội bộ không thay thế biểu mẫu/thông báo mới nhất của BTC; trước khi nộp hãy kiểm tra [REV WIC 2026](https://revwic.vn/).
