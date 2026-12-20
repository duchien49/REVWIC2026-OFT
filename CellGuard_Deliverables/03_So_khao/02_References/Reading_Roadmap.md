# Lộ trình đọc theo giai đoạn và vai trò

**Cập nhật 19/12/2026:** mốc đọc 14–18/12 dưới đây là lịch lịch sử. Hạn nộp sơ loại chính thức hiện là 31/12/2026 [R01]; ưu tiên các nguồn liên quan trực tiếp, đối chiếu code hiện tại và tránh đọc công cụ chưa dùng nếu không ảnh hưởng claim.

## Giai đoạn 1 — Hoàn thiện hồ sơ (lịch cũ 14–18/12; phần còn lại cần chốt trước 29/12)

| Thứ tự | Nguồn | Người chính | Ghi lại |
|---|---|---|---|
| 1 | REV WIC [R01] | Hiền Đức | Rubric, trang, deadline, data/ethics, demo |
| 2 | NIST SP 800-207 [R02] | Hiền Đức | PE/PA/PEP, trust boundary, policy flow |
| 3 | NISTIR 8259A/series [R03–R04] | Hiền Đức, Nguyễn Trọng | Identity, access, protection, state awareness |
| 4 | 3GPP, GSMA, ITU [R05, R07–R08] | Hiền Đức | 5G security layer và giới hạn CellGuard |
| 5 | MQTT, EMQX, Mosquitto [R14, R16–R20] | Nguyễn Trọng | Connect vs publish/subscribe auth, topics, broker feature limits |
| 6 | Bối cảnh Việt Nam/bài liên quan [R12–R13] | Hiền Đức | Vendor self-report; claim chưa xác nhận |
| 7 | MITRE ICS/NIST OT [R06, R09] | Hiền Đức | Threat scenarios có giới hạn an toàn |
| 8 | Pegatron/Toshiba/VietnamNet + ITU/5G-ACIA + 2 survey học thuật [R12, R42–R47] | Hiền Đức | Bối cảnh Việt Nam, counterevidence, phân loại nguồn và giới hạn claim |

Artifact: literature matrix gồm claim, source, loại nguồn, evidence, limitation, implication, trạng thái đọc.

## Giai đoạn 2 — Prototype hẹp (code hiện đã có trong repo; còn review/verify)

- Nguyễn Trọng: Node/TypeScript/Next API, Aedes hooks, MQTT.js, Zod, SQLite; đọc [M3 stack guide](../../01_Vai_tro/Backend_Data_Nguyen_Trong/Su_dung_tools/01_Stack_Hien_hanh_Node_Next_Aedes_SQLite.md) và R48–R51.
- Quốc Vinh: Next.js/React, dashboard data flow, simulator/ground truth, Playwright; đọc [M4 stack guide](../../01_Vai_tro/Frontend_Simulator_QA_Quoc_Vinh/Su_dung_tools/01_Stack_Hien_tai_Next_MQTT.md), R48–R52.
- Hiền Đức: Mermaid, GitHub workflow, Zotero/citation audit; đọc R30–R33.
- Docker Compose không cần cho demo hiện tại; chỉ thêm nếu kiến trúc service sau này yêu cầu [R28].
- Open5GS/UERANSIM, Prometheus, Wireshark là nâng cao; không để chúng chặn hồ sơ/MVP.

## Giai đoạn 3 — Nếu vào vòng phát triển

Đo theo NIST SP 800-55 [R10–R11], rà OT với NIST SP 800-82 Rev.3 [R06], đọc toàn văn R13 trước literature review, dùng ATT&CK ICS làm threat-to-test mapping chỉ trong lab [R09]. Ghi ngày đọc, section/page, claim và paraphrase do người viết kiểm tra; tránh sao chép dài.

## Mẫu literature matrix

| Claim/câu hỏi | Source + section/page | Loại nguồn | Điều nguồn chứng minh | Hạn chế | CellGuard implication | Đã đọc? |
|---|---|---|---|---|---|---|
| Broker gọi HTTP authz được không? | EMQX docs, section... | Vendor docs | Cấu hình edition/version đó | Edition/license/version | Broker spike | Chưa/Đã |
| Use case có lý do dùng 5G không? | Interview + official source | User + official | Nhu cầu/ngữ cảnh cụ thể | Không đại diện thị trường | Problem statement | Chưa/Đã |
| Policy + behavior tốt hơn ACL tĩnh không? | CellGuard experiment | Kết quả thực nghiệm | Scenario đã chạy | Synthetic/lab | RQ2 | Chưa/Đã |
