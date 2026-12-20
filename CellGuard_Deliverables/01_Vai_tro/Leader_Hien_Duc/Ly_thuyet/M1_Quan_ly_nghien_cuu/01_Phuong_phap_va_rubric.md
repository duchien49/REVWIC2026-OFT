# M1 — Phương pháp nghiên cứu, người dùng và rubric

## Kết quả học tập

Bạn có thể chuyển đề tài rộng thành problem statement có thể kiểm tra; phân biệt giả thuyết với phát hiện; lập bằng chứng định tính; map proposal vào rubric; xác định claim cần nguồn hoặc phép đo.

## Chu trình nghiên cứu

### 1. Vấn đề và người dùng

Ghi vấn đề theo actor + task + obstacle + consequence. Ví dụ: “Người [vai trò] cần [công việc] nhưng khó [trở ngại], dẫn đến [hệ quả quan sát được].”

| Giả thuyết | Cách kiểm tra | Evidence cần có | Dấu hiệu bác bỏ |
|---|---|---|---|
| Thiếu visibility thiết bị MQTT | Trao đổi vận hành/integrator, đọc tài liệu | Workflow/sự cố cụ thể và được phép trích | Có registry phù hợp, vấn đề ở nơi khác |
| Policy theo device/topic hữu ích | Walkthrough cách quản lý hiện tại | Case cụ thể và tiêu chí người dùng | ACL/gateway đang đáp ứng đầy đủ |
| Có lý do dùng 5G | Hỏi yêu cầu mobility/coverage/QoS/private network | Yêu cầu cụ thể từ use case/nguồn | Wi-Fi/Ethernet đáp ứng tốt hơn |

### 2. Phỏng vấn khám phá

Dùng phỏng vấn bán cấu trúc. Hỏi sự kiện gần nhất, quy trình hiện tại, workaround, ai ra quyết định, tác động, quyền dữ liệu và tiêu chí chấp nhận. Tránh câu hỏi dẫn dắt như “anh/chị có dùng CellGuard không?”.

Ghi participant code, vai trò chung, ngày, consent, câu hỏi, theme, quote nếu được phép, confidence và counter-evidence. Mẫu nhỏ chỉ dùng discovery định tính, không đại diện thống kê.

### 3. Tổng hợp

Đánh dấu các chủ đề onboarding, identity, authorization, visibility, alert fatigue, response, 5G constraints. Gom thành theme nhưng giữ trường hợp trái chiều. Không lấy một quote làm kết luận toàn ngành.

### 4. Research questions và claim

Problem statement mô tả user/task/obstacle có evidence, không nhét giải pháp vào định nghĩa vấn đề. RQ cần quan sát/đo được trong scope; dùng [literature review và question matrix M1/M2](../../../../04_Nghien_cuu/03_M1_M2_Literature_Review_va_Question_Matrix.md) làm bản hiện hành.

Mỗi claim cần evidence loại phù hợp: tiêu chuẩn, tài liệu chính thức, vendor self-report, paper đã đọc, interview hoặc lab result. Dùng động từ chính xác: “quy định”, “tài liệu mô tả”, “người tham gia cho biết”, “trong lab đo được”.

## Rubric REV WIC

Website cuộc thi công bố: problem/context Việt Nam 15; user/evidence 15; impact/inclusion/sustainability 15; technical fit/5G 15; creativity 15; ethics/safety/responsible AI 10; plan/presentation/Q&A 10; demo/PoC 5. Hồ sơ tối đa 5 trang, demo không bắt buộc ở sơ loại [R01].

| Tiêu chí | Cần chứng minh |
|---|---|
| Problem/context | Vấn đề cụ thể, có liên hệ bối cảnh Việt Nam |
| User/evidence | Ai dùng, task nào, evidence và hiện trạng |
| Impact | Ai hưởng lợi, ai chịu rủi ro, inclusion/accessibility |
| Technical/5G | Kiến trúc làm được, lý do 5G, đối chứng |
| Creativity | Đóng góp hẹp, khác biệt có căn cứ |
| Ethics/safety | Dữ liệu, consent, simulation, human review |
| Plan/Q&A | Roadmap 30–90 ngày, owner, risk |
| Demo | Chỉ làm nếu sẵn; không để lấn evidence |

Rubric là checklist coverage, không phải lý do đưa claim thiếu căn cứ vào hồ sơ.

## Cách viết 5G

Không khẳng định 5G an toàn hơn Wi-Fi nếu không có evidence. Chọn yêu cầu cụ thể như mobility, coverage, private network hoặc QoS nếu use case chứng minh. CellGuard xử lý app/device layer; 3GPP TS 33.501 mô tả security 5G System [R05].

## Nguồn

[REV WIC](../../../../03_So_khao/02_References/Reference_Register.md#r01), [NIST SP 800-55 Vol.1](../../../../03_So_khao/02_References/Reference_Register.md#r10), [3GPP TS 33.501](../../../../03_So_khao/02_References/Reference_Register.md#r05).
