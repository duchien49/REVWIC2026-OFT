# 01 — Kế hoạch, đầu ra và mốc bàn giao

**Cửa sổ hiện tại:** 14–31/12/2026, còn 17 ngày đến hạn sơ loại 31/12. Website REV WIC công bố hồ sơ tối đa 5 trang; demo/PoC không bắt buộc ở sơ loại và chiếm 5 điểm [R01]. Ưu tiên problem/user evidence, 5G rationale, feasibility/ethics và hồ sơ; PoC nhỏ làm song song nếu không gây trễ.

## 1. Tiêu chí hoàn thành trước khi nộp

- [ ] Xác minh biểu mẫu, giới hạn trang/định dạng, tên đội/thành viên và thông báo mới.
- [ ] Chọn một use case hẹp; giải thích lý do xét 5G/5G riêng và đối chứng phù hợp.
- [ ] Cố gắng 3–8 cuộc trao đổi khám phá; nếu không tiếp cận được, ghi trung thực và lập kế hoạch xác minh.
- [ ] Ghi consent, ẩn danh; không đưa bí mật hoặc định danh không cần thiết vào hồ sơ.
- [ ] Có threat boundary, architecture/data flow, một scenario normal và ít nhất ba vi phạm policy.
- [ ] Đối chiếu giải pháp thay thế, không tuyên bố “chưa có giải pháp”.
- [ ] Bản thuyết minh tối đa 5 trang theo mẫu, claim có nguồn.
- [ ] Roadmap 30–90 ngày, risks, ethics, nhu cầu lab/cố vấn, fallback nếu thiếu 5G access.
- [ ] Nộp sớm khi đủ điều kiện; giữ bản cuối và receipt.

## 2. Kế hoạch ngày

| Ngày | Trọng tâm | Owner | Bàn giao |
|---|---|---|---|
| 14/12 | Freeze đội hình/rubric; backlog | Hiền Đức | RACI, checklist, câu hỏi thiếu |
| 15/12 | Chọn giả thuyết/user; mời phỏng vấn; đọc nền | Hiền Đức; M3/M4 hỗ trợ | Interview guide, contact log, matrix |
| 16–17/12 | Trao đổi chuyên gia/người dùng; chọn use case | Cả nhóm | Ghi chú ẩn danh, evidence table |
| 18/12 | Chốt 5G rationale, so sánh, RQ | Hiền Đức | Problem statement v1, comparison, RQ |
| 19/12 | Kiến trúc/API/broker spike | Hiền Đức + Nguyễn Trọng | Architecture, broker decision record |
| 20–21/12 | Viết hồ sơ; PoC hẹp nếu sẵn sàng | Hiền Đức; M3 | Proposal draft, evidence nếu đã chạy |
| 22–23/12 | Impact/inclusion/sustainability/ethics review | Cả nhóm | Evidence gaps, ethics note |
| 24–25/12 | Tích hợp và rà claim/citation | Hiền Đức; cả nhóm review | Proposal v0.8, citation audit |
| 26–27/12 | Chấm thử theo rubric, sửa narrative | Cả nhóm | Scorecard, proposal v0.9 |
| 28/12 | Thể thức, trang, roadmap, risk review | Hiền Đức | Candidate v1.0 |
| 29/12 | Đối chiếu thông báo, chốt bản | Hiền Đức | Frozen submission |
| 30/12 | Nộp nếu hệ thống nhận; giữ receipt | Hiền Đức | Receipt |
| 31/12 | Buffer theo hướng dẫn BTC | Hiền Đức | Receipt cuối nếu cần |

M3/M4 có thể hỗ trợ liên hệ/nguồn công khai; Hiền Đức chịu trách nhiệm tổng hợp claim. Không biến giả định thành evidence nếu thiếu phỏng vấn.

## 3. Roadmap có điều kiện sau sơ loại

Mốc sau trên website cuộc thi là dự kiến; kiểm tra lại với BTC [R01].

| Thời gian | Mục tiêu | Bàn giao |
|---|---|---|
| 12–18/01/2027 | Xác nhận cố vấn, freeze testbed/threat model | Setup tái lập, decision log |
| 19–31/01 | Identity, registry, broker authn/authz hoặc ACL sync | Allow/deny scenarios, audit |
| 01–10/02 | Event pipeline, rules, alert explanation | Synthetic dataset, rule spec |
| 11–17/02 | So sánh static ACL/CellGuard, đo metrics/overhead | Report, raw data, limits |
| 18–23/02 | Tích hợp và demo script | Release candidate |
| 24–26/02 | Diễn tập pitch/Q&A | Package bán kết |
| 27/02 dự kiến | Bán kết | Theo thông báo BTC |
| 27/03 dự kiến | Chung kết nếu được chọn | Theo thông báo BTC |

## 4. Cấu trúc hồ sơ 5 trang — gợi ý

1. Tên, đội/người dùng, tóm tắt và value proposition.
2. Bối cảnh Việt Nam, vấn đề, user evidence, khoảng trống.
3. Giải pháp, kiến trúc, dữ liệu và trust boundary.
4. Vai trò 5G, đối chứng, giới hạn, khác biệt.
5. Kiểm chứng, metric, ethics/risks, impact và roadmap 30–90 ngày.

Mẫu/điều lệ BTC được ưu tiên nếu khác [R01].

## 5. Definition of Done

Mỗi issue ghi mục tiêu, owner, reviewer, hạn, phụ thuộc và tiêu chí nghiệm thu. Tài liệu có trạng thái Draft/Review/Approved và ngày. Việc hoàn tất khi artifact được lưu, có evidence hoặc ghi rõ chưa kiểm chứng, và reviewer đã đọc. Vì trưởng nhóm kiêm hai vai, M3/M4 bàn giao summary/evidence ở dạng dùng ngay.