# Lộ trình đọc theo giai đoạn và vai trò

## Giai đoạn 1 — Hoàn thiện hồ sơ (14–18/12)

| Thứ tự | Nguồn | Người chính | Ghi lại |
|---|---|---|---|
| 1 | REV WIC [R01] | Hiền Đức | Rubric, trang, deadline, data/ethics, demo |
| 2 | NIST SP 800-207 [R02] | Hiền Đức | PE/PA/PEP, trust boundary, policy flow |
| 3 | NISTIR 8259A/series [R03–R04] | Hiền Đức, Nguyễn Trọng | Identity, access, protection, state awareness |
| 4 | 3GPP, GSMA, ITU [R05, R07–R08] | Hiền Đức | 5G security layer và giới hạn CellGuard |
| 5 | MQTT, EMQX, Mosquitto [R14, R16–R20] | Nguyễn Trọng | Connect vs publish/subscribe auth, topics, broker feature limits |
| 6 | Bối cảnh Việt Nam/bài liên quan [R12–R13] | Hiền Đức | Vendor self-report; claim chưa xác nhận |
| 7 | MITRE ICS/NIST OT [R06, R09] | Hiền Đức | Threat scenarios có giới hạn an toàn |

Artifact: literature matrix gồm claim, source, loại nguồn, evidence, limitation, implication, trạng thái đọc.

## Giai đoạn 2 — Prototype hẹp

- Nguyễn Trọng: Python/venv/Paho, FastAPI, broker, SQLite; đọc R15–R25.
- Quốc Vinh: MQTTX, React/Vite, scenario matrix; đọc R26–R29.
- Hiền Đức: Mermaid, GitHub workflow, Zotero/citation audit; đọc R30–R33.
- Docker Compose thêm sau khi từng service chạy riêng [R28].
- Open5GS/UERANSIM, Prometheus, Wireshark là nâng cao; không để chúng chặn hồ sơ/MVP.

## Giai đoạn 3 — Nếu vào vòng phát triển

Đo theo NIST SP 800-55 [R10–R11], rà OT với NIST SP 800-82 Rev.3 [R06], đọc toàn văn R13 trước literature review, dùng ATT&CK ICS làm threat-to-test mapping chỉ trong lab [R09]. Ghi ngày đọc, section/page, claim và paraphrase do người viết kiểm tra; tránh sao chép dài.

## Mẫu literature matrix

| Claim/câu hỏi | Source + section/page | Loại nguồn | Điều nguồn chứng minh | Hạn chế | CellGuard implication | Đã đọc? |
|---|---|---|---|---|---|---|
| Broker gọi HTTP authz được không? | EMQX docs, section... | Vendor docs | Cấu hình edition/version đó | Edition/license/version | Broker spike | Chưa/Đã |
| Use case có lý do dùng 5G không? | Interview + official source | User + official | Nhu cầu/ngữ cảnh cụ thể | Không đại diện thị trường | Problem statement | Chưa/Đã |
| Policy + behavior tốt hơn ACL tĩnh không? | CellGuard experiment | Kết quả thực nghiệm | Scenario đã chạy | Synthetic/lab | RQ2 | Chưa/Đã |