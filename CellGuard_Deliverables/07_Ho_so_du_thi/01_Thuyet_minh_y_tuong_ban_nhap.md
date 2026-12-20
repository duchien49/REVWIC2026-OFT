# CellGuard — Kiểm soát quyền MQTT có truy vết cho thiết bị IIoT trong bối cảnh 5G riêng

**Tên đội:** Team 04  
**Trường:** `[NHÓM ĐIỀN TÊN TRƯỜNG ĐÚNG HỒ SƠ]`  
**Nhóm chủ đề trên portal:** `[NHÓM XÁC NHẬN TÊN CHỦ ĐỀ CHÍNH THỨC; gợi ý: sản xuất thông minh/khu công nghiệp]`  
**Thành viên:** Hiền Đức — nhóm trưởng, M1 Project Lead + M2 Research & Security; Nguyễn Trọng — M3 Backend/Data; Quốc Vinh — M4 Frontend/Simulator/QA. Nhóm cần xác nhận contribution thực tế của từng người trước khi nộp.  
**5 từ khóa:** 5G Private; IIoT; MQTT; access control; auditability.  
**Giá trị đề xuất trong một câu:** CellGuard kiểm tra danh tính thiết bị giả lập, giới hạn quyền publish MQTT theo topic và tạo bằng chứng cảnh báo rule-based để nhóm đánh giá khả năng truy vết trong một testbed IIoT.

## 1. Vấn đề và người dùng

Nhà máy thông minh có thể kết nối gateway, cảm biến, camera và phương tiện tự hành qua mạng không dây. Tại Việt Nam, nguồn công khai ghi nhận thử nghiệm 5G riêng gắn với nhà máy Pegatron ở Hải Phòng năm 2023; Viettel High Tech sau đó công bố triển khai mạng 5G Private tại nhà máy Toshiba Asia Industrial Products ở Đồng Nai, trong đó có kết nối AGV qua CPE [R42, R12]. Đây là ví dụ triển khai được tường thuật bởi cơ quan/nhà cung cấp, không chứng minh mọi nhà máy đã dùng private 5G hoặc gặp cùng vấn đề bảo mật.

Các ý kiến được VietnamNet tường thuật cũng nêu rằng triển khai mạng riêng cho doanh nghiệp có thể bị hạn chế bởi mức tự động hóa, độ phức tạp tích hợp cloud/edge/OT và bài toán lợi ích [R47]. Vì vậy nhóm không giả định thị trường đã sẵn sàng mua một công cụ mới.

**Người dùng mục tiêu giả định:** kỹ sư/nhân sự OT-IT hoặc quản trị gateway/broker cần biết thiết bị nào được phép gửi loại telemetry nào và truy xuất lý do khi một bản tin bị từ chối. **Giả thuyết cần kiểm chứng:** việc gắn identity ứng dụng với allowlist topic và evidence log có giúp việc rà soát lab dễ hiểu hơn hay không. Workspace hiện chưa có interview record/consent làm bằng chứng primary; đây chưa phải pain point đã xác nhận.

## 2. Khoảng trống hiện tại và câu hỏi kiểm chứng

MQTT định nghĩa mô hình publish/subscribe; QoS mô tả semantics giao nhận, không phải quyền truy cập [R14]. NIST Zero Trust và baseline an ninh IoT cung cấp nguyên tắc/khả năng để hình thành policy, còn ITU-T Y.4228 nêu framework IIoT manufacturing và khả năng quản lý policy truy cập dịch vụ [R02, R04, R43]. Survey học thuật về IoT access control ghi nhận tính dị thể và yêu cầu khác nhau theo ứng dụng; survey 5G-IoT security đặt các thách thức theo nhiều lớp [R45, R46].

Các nền tảng OT thương mại đã công bố năng lực inventory, visibility và anomaly monitoring [R38–R41]. Nguồn đó là vendor documentation, không phải benchmark độc lập. Nhóm **không tuyên bố** CellGuard mới nhất, thay thế OT platform, phát hiện mọi tấn công hay đã tìm ra khoảng trống toàn ngành.

**Câu hỏi nghiên cứu:** Trong testbed IIoT tổng hợp dùng MQTT, prototype gắn application device identity với quyền publish theo topic có thực thi đúng các kết quả đã định nghĩa và tạo evidence cho rule cảnh báo rate có truy vết hay không? Chỉ kết luận theo kịch bản, cấu hình và dữ liệu đã công bố.

## 3. Giải pháp và kiến trúc

CellGuard là dashboard/lab prototype. Thiết bị mô phỏng dùng MQTT.js; broker Aedes được mở tạm trên loopback; policy kiểm tra identity, trạng thái, topic và quyền publish; SQLite lưu decision, alert, audit và run metadata. Dashboard Next.js/React hiển thị thiết bị, history, cảnh báo và metrics. Một client observer độc lập kiểm tra telemetry đã nhận thay vì chỉ tin PUBACK. Cảnh báo rate hiện là rule-based: số publish được phép trong cửa sổ cấu hình; alert không chứng minh attack.

```mermaid
flowchart LR
    U[Người vận hành lab] --> UI[Next.js + React dashboard]
    UI --> API[API route + schema validation]
    API --> LAB[Lab / scenario runner]
    LAB --> C[MQTT.js simulator]
    C --> B[Aedes broker loopback]
    B --> P[Identity + topic policy + rate rule]
    B --> O[MQTT.js delivery observer]
    P --> DB[(SQLite: decisions / alerts / audit / runs)]
    O --> DB
    DB --> UI
```

Prototype hiện có trong repo là **synthetic-loopback**, không tích hợp 5G Core, SIM/AKA, radio, handover, PLC hay nhà máy; các yếu tố đó không được mô tả như đã triển khai. Mô hình private network và ranh giới OT/IT cần thiết kế theo use case thực nếu nhóm được hướng dẫn mở rộng [R44].

## 4. Vai trò của 5G và phương án kết nối

5G riêng là giả thuyết phù hợp khi use case cần tính di động của AGV, vùng phủ trong nhà xưởng, quản trị kết nối thiết bị hoặc QoS mà hạ tầng hiện có không đáp ứng. Nguồn Viettel/Toshiba mô tả một ví dụ cụ thể ở Việt Nam, nhưng số đo trong thông cáo của provider không phải benchmark độc lập [R12]. Nhóm sẽ chọn kết nối sau khi xác nhận yêu cầu và có điều kiện thử được phép.

| Phương án | Lợi thế cần đánh giá | Câu hỏi/giới hạn |
|---|---|---|
| Ethernet/Wi‑Fi | Có thể đủ cho telemetry cố định; hạ tầng quen thuộc | Dead zone, roaming, nhiễu, phân vùng và quản trị thiết bị có đáp ứng yêu cầu không? |
| 4G/public cellular | Phủ rộng, có thể phù hợp kết nối ngoài khu vực | Có đáp ứng policy/site control, coverage, latency và chi phí use case không? |
| 5G Private/NPN | Có thể thiết kế theo khu vực/use case và nhiều loại thiết bị | Cần xác nhận spectrum/deployment model, integration OT, chi phí và năng lực vận hành; không mặc định luôn tốt hơn |

CellGuard nằm trên lớp ứng dụng/broker: MQTT authorization là phần cần kiểm tra; không thay thế bảo mật 5G System theo 3GPP [R05]. Giá trị 5G sẽ được đánh giá bằng so sánh cùng workload trên các transport được phép; localhost hiện tại chỉ kiểm tra logic ứng dụng, không đo radio/network latency.

## 5. Kế hoạch đánh giá và chỉ số

Trước mỗi run, nhóm khóa scenario, expected result và nhãn. Bộ demo hiện có: normal, unknown identity, credential sai, sai topic, subscribe và burst; thêm kiểm tra status/policy qua UI. Các trường hợp broker/service outage, malformed input và thu hồi subscription cũ cần được bổ sung/kiểm tra trước khi claim đã xử lý.

- **Policy correctness:** số decision khớp expected / tổng decision; báo cả false allow và false deny.
- **Rule alert:** TP/FP/FN/TN, precision, recall, F1, FPR và số mẫu tuyệt đối; label synthetic phản ánh rule deviation đã cài đặt, không phải sự cố thực.
- **Thời gian:** decision latency trong code hiện đo thời gian hàm evaluate; không phải end-to-end, radio latency hay MQTT delivery delay. Nếu đo hiệu năng, báo median/p95 khi số mẫu phù hợp, repetitions và điều kiện máy.
- **So sánh:** static ACL hiện là shadow calculation trên cùng request, không phải broker thứ hai; metrics dashboard tích lũy có thể trộn scenarios. Cần phân tầng theo scenario và kiểm soát host/config trước khi rút kết luận.
- **Tái lập:** export có revision/runtime/platform/config/run status khi được tạo; bổ sung thủ công CPU/RAM, operator, transport, repetitions, command và raw artifacts. Không có execution result nào được điền sẵn trong bản nháp này.

## 6. Tác động, an toàn và khả thi

Tác động dự kiến là giúp kỹ sư/lab analyst quan sát quyết định MQTT, xem lý do và truy vết event trong môi trường thử. Chỉ số impact nên là thời gian tìm lại evidence, tỷ lệ thao tác được truy vết và khả năng giải thích state; chưa có số liệu impact. Nhóm sẽ không gửi lệnh điều khiển AGV/PLC, không gây tải lên hệ thống sản xuất, không quét/hack mạng thật và không phát sóng radio. Chỉ dùng dữ liệu synthetic/public hoặc dữ liệu lab được phép. Tôn trọng privacy: không đưa credential, thông tin nhà máy hoặc phỏng vấn định danh vào public repo.

Rule threshold minh bạch và con người đánh giá cảnh báo; không dùng AI/ML để tự cô lập thiết bị. Synthetic labels không thay cho ground truth ngoài thực địa. Demo hiện local-only, không có authentication tài khoản hoặc TLS; không triển khai production. Hình nhà máy trong demo là minh họa. Trước khi dùng dữ liệu/ảnh/phỏng vấn ngoài repo, cần quyền và rà IP/license.

## 7. Kế hoạch phát triển 30–90 ngày

| Giai đoạn | Việc chính | Owner | Bằng chứng/gate |
|---|---|---|---|
| Ngày 1–14 | Xác nhận người dùng/quy trình và requirements; khóa threat model, scenario labels; đo baseline hiện có | Hiền Đức + cả nhóm | Interview consent/notes nếu có; nếu không có, giữ problem ở mức giả thuyết |
| Ngày 15–30 | Hoàn thiện device registry/policy/API, run export và test boundary | Nguyễn Trọng | API/DB schema, unit/integration log, fail behavior theo broker cụ thể |
| Ngày 15–30 | Hoàn thiện dashboard/evidence/accessibility, scenario output | Quốc Vinh | E2E/manual QA record, screenshots scrubbed, known issues |
| Ngày 31–60 | So sánh static ACL và CellGuard theo scenario cố định; đo correctness/false decisions/alert metrics | M3 + M4 | Raw JSON, config, commit, repetitions, counts, metric script |
| Ngày 61–90 | Nếu có lab/ủy quyền, so sánh transport (Wi‑Fi/4G/5G NPN); phân tích threat/ops/IP; chuẩn bị demo | Cả nhóm; Hiền Đức tổng hợp | Test plan được duyệt, không dùng radio ngoài phạm vi được phép; báo limitations |

## 8. Nhóm và trách nhiệm

- **Hiền Đức — nhóm trưởng, M1+M2:** scope, rubric, user discovery/evidence, related work, 5G/security boundary, proposal, ethics/IP/AI disclosure, final review.
- **Nguyễn Trọng — M3 Backend/Data:** API/schema, broker/policy integration, database/export, security/error handling, raw run evidence.
- **Quốc Vinh — M4 Frontend/Simulator/QA:** dashboard, synthetic scenarios, evidence UI, accessibility/usability review, execution logs, screenshots/issue handoff.

Phân công này là trách nhiệm dự kiến; từng người phải xác nhận phần đã tự thực hiện và phần được hỗ trợ bởi teammate/AI trước khi ký/nộp.

## 9. Tài liệu tham khảo cốt lõi

Các mã trỏ tới metadata/URL và ghi chú nguồn trong [Reference Register](../03_So_khao/02_References/Reference_Register.md): [R01] thể lệ REV WIC-2026; [R02] NIST SP 800-207; [R04] NISTIR 8259A; [R05] 3GPP TS 33.501; [R12] Viettel High Tech/Toshiba (provider); [R14] OASIS MQTT 5.0; [R38–R41] tài liệu vendor; [R42] cổng Make in Viet Nam/MIC về Pegatron; [R43] ITU-T Y.4228; [R44] 5G-ACIA NPN; [R45] Ahmed et al. (2024), IEEE Access; [R46] Ragothaman et al. (2023), Sensors; [R47] VietnamNet.

> **Trạng thái:** bản nháp Markdown ngày 19/12/2026 để nhóm rà soát. Trường học, chủ đề portal, user evidence, contribution cá nhân, test outcomes và form registration đang chờ thành viên xác nhận. Không coi đây là hồ sơ đã nộp hoặc kết quả nghiên cứu.
