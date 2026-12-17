# 01 — Kế hoạch nước rút 17–31/12/2026

**Cập nhật theo ngày 17/12/2026: còn 14 ngày đến hạn nhận hồ sơ 31/12.** Website REV WIC cho phép hồ sơ dùng dữ liệu công khai/tổng hợp/mẫu và không bắt buộc có sản phẩm hoàn chỉnh ở vòng sơ loại; bản thuyết minh tối đa 5 trang [R01]. Vì vậy, bàn giao ưu tiên là proposal có nguồn, evidence trung thực, kiến trúc và lộ trình kiểm chứng.

### Chốt công việc Hiền Đức đến hạn 17/12

| Việc trong kế hoạch | Trạng thái trong bộ hồ sơ | Việc còn lại của Hiền Đức |
|---|---|---|
| Đọc/đối chiếu rubric sơ loại | Đã rà các tiêu chí và trọng số trong trang chính thức; đã ánh xạ trong rubric traceability [R01] | Kiểm tra lại biểu mẫu/portal khi điền và trước khi nộp |
| Chốt use case giả thuyết | Đã chốt **AGV/gateway gửi telemetry MQTT chỉ đọc**, không có lệnh điều khiển; giả thuyết nhu cầu vẫn chưa xác nhận | Xin M3/M4 rà tính khả thi và phản biện giả định |
| Phân chia M1/M2, M3, M4 | Đã đồng bộ theo nhóm hiện tại: Hiền Đức M1+M2, Nguyễn Trọng M3, Quốc Vinh M4 | Xác nhận lại với hai thành viên và thống nhất đầu ra họ nhận |
| Liên hệ người có kinh nghiệm để discovery | Đã soạn thư mời, câu hỏi trung tính, consent và form ghi chú tại [kế hoạch outreach](../04_Nghien_cuu/04_Outreach_Plan_va_Mau_phong_van.md) | **Chưa gửi/chưa phỏng vấn trong workspace.** Chọn người phù hợp và gửi thật; ghi trạng thái dù có/không phản hồi. Không ghi kết quả thay cho người tham gia. |

Rubric sơ loại trên trang REV WIC hiện nêu 8 tiêu chí (tổng 100 điểm), trong đó demo/PoC 5 điểm; thông báo nêu demo/PoC không bắt buộc ở sơ loại. Trang chính thức cũng cho phép dữ liệu công khai, tổng hợp hoặc mẫu nếu khai báo loại dữ liệu. Hạn nhận hồ sơ là 31/12/2026 [R01]. Những chi tiết này đã được kiểm tra lại ngày 17/12; trước khi nộp cần đối chiếu bản thể lệ/biểu mẫu tải từ BTC.

## 1. Trạng thái xuất phát

Bộ hồ sơ hiện có kế hoạch, lý thuyết, nguồn, kiến trúc tham chiếu, rubric, interview guide và role guides. Chưa có trong thư mục deliverables: proposal cuối, interview notes, prototype source, kết quả kiểm thử hoặc submission receipt. Nhóm cần cập nhật trạng thái nếu đã hoàn thành các việc này bên ngoài workspace; không tự đánh dấu Done.

## 2. Ưu tiên theo rubric vòng 1

| Tiêu chí công bố | Điểm | Bàn giao chứng minh |
|---|---:|---|
| Vấn đề và bối cảnh Việt Nam | 15 | Problem statement + nguồn bối cảnh, giới hạn claim |
| Người dùng và bằng chứng | 15 | User profile, evidence log; phân biệt phỏng vấn với nguồn công khai |
| Tác động, hòa nhập, bền vững | 15 | Beneficiary/risk/accessibility/sustainability hypothesis + cách đo |
| Giải pháp kỹ thuật và fit 5G | 15 | Kiến trúc, use case, so sánh transport, ranh giới 5G |
| Sáng tạo/nguyên bản | 15 | Related-work/market comparison và contribution hẹp |
| Đạo đức, an toàn, AI có trách nhiệm | 10 | Data/consent/safety/IP/AI declaration |
| Kế hoạch, trình bày, phản biện | 10 | Roadmap 30–90 ngày, risk, Q&A |
| Demo/PoC | 5 | Nếu có; không bắt buộc ở sơ loại |

Rubric và yêu cầu cần đối chiếu lại biểu mẫu chính thức trước khi nộp [R01].

## 3. Kế hoạch từng ngày

| Ngày | Owner | Đầu ra | Gate |
|---|---|---|---|
| 17/12 | Hiền Đức | Rubric, giả thuyết use case và phân công đã được ghi; mẫu liên hệ/phỏng vấn sẵn sàng | Mời phỏng vấn chỉ được đánh dấu hoàn tất sau khi thực sự gửi; không ghi kết quả chưa có |
| 18/12 | Hiền Đức + M3 | Problem statement v1; chốt topic/device scenario; kiểm tra ranh giới 5G | Scope chỉ còn MQTT + identity + topic policy + rule alert |
| 19/12 | M3 + Hiền Đức | Broker spike/ADR; API contract; evidence table v1 | Quyết định broker hoặc ghi conditional/fallback rõ |
| 20/12 | Hiền Đức | Proposal v0.5 theo 5 trang; RACI/roadmap | Mọi section rubric có nội dung |
| 21–22/12 | Cả nhóm | Phỏng vấn nếu tiếp cận được; user evidence; impact/safety review | Nếu không phỏng vấn, dùng public/synthetic và nêu giới hạn |
| 23/12 | M4 + M3 | Kịch bản demo/mô phỏng và expected outcomes; prototype chỉ nếu đã sẵn | Không để PoC kéo trễ hồ sơ |
| 24/12 | Hiền Đức | Proposal v0.8; related-work comparison; references | Claim có nguồn hoặc nhãn giả thuyết |
| 25/12 | M3/M4 review | Architecture/API/acceptance review | Tìm fail-open, claims vượt khả năng |
| 26/12 | Cả nhóm | Chấm thử rubric; sửa phần yếu | Mỗi tiêu chí có evidence |
| 27–28/12 | Hiền Đức | Proposal v0.9, ethics/IP/AI declaration, language edit | Nội dung theo đúng mẫu |
| 29/12 | Cả nhóm | Review cuối, citation/link audit, check thành viên | Khóa nội dung |
| 30/12 | Hiền Đức | Nộp khi portal sẵn sàng; giữ receipt/bản đã gửi | Submission package lưu lại |
| 31/12 | Hiền Đức | Buffer theo hướng dẫn BTC | Chỉ sửa lỗi nộp |

## 4. Roadmap 30–90 ngày nếu vào vòng sau

| Giai đoạn | Owner chính | Bàn giao/đánh giá |
|---|---|---|
| Ngày 1–14 | Cả nhóm | Xác nhận yêu cầu cố vấn, user discovery, freeze requirements/threat model |
| Ngày 15–30 | Nguyễn Trọng | Device registry, policy service, broker integration; publish/subscribe allow/deny |
| Ngày 15–30 | Quốc Vinh | Simulator có nhãn, dashboard status/alert/audit |
| Ngày 31–50 | M3 + M4 | Rule-based behavior monitor, audit completeness, repeatable scenarios |
| Ngày 51–70 | Cả nhóm | Static ACL baseline; đo correctness, precision/recall/FPR, latency, overhead |
| Ngày 71–90 | Hiền Đức + cả nhóm | Hardening, limitations, demo, final report và Q&A |

Tất cả mốc sau 31/12 phụ thuộc lịch BTC/cố vấn; cập nhật khi có thông báo chính thức [R01].

## 5. Definition of Done cho hồ sơ

- Nêu rõ hiện trạng evidence và dữ liệu synthetic/public.
- Problem statement không khẳng định user pain chưa kiểm chứng.
- 5G có use-case rationale, đối chứng và giới hạn.
- Có contribution hẹp, liên quan solutions table.
- Có architecture/data flow, risks, ethics, owner và roadmap.
- Thể thức đúng mẫu, tối đa 5 trang; lưu receipt.
