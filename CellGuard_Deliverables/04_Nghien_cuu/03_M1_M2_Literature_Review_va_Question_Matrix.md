# Tổng quan lý thuyết, câu hỏi nghiên cứu và ma trận kiểm chứng

**Phụ trách:** Hiền Đức — M1 (Project Lead) và M2 (Research & Security)
**Phiên bản:** 1.1 · **Ngày rà soát:** 19/12/2026
**Trạng thái:** nền tảng nghiên cứu và prototype source hiện có; chưa có interview evidence hoặc test execution record được xác nhận trong lần rà soát này.

## 1. Mục đích và giới hạn

Tài liệu này khóa cách diễn đạt học thuật cho CellGuard 5G: nêu câu hỏi có thể kiểm chứng, phân biệt tri thức nền với giả thuyết và đề xuất cách đánh giá trong lab. Đây là **rapid, scoped literature review** phục vụ thiết kế đề tài, không phải systematic review: chưa đăng ký protocol, chưa truy vấn nhiều cơ sở dữ liệu có quy trình tái lập, chưa sàng lọc hai người độc lập, nên không tuyên bố tổng quan bao quát toàn bộ lĩnh vực.

Phạm vi nghiên cứu là một nguyên mẫu lab bảo vệ luồng **telemetry MQTT chỉ đọc** từ thiết bị/gateway AGV giả lập. Code hiện chạy Next.js/React, MQTT.js, broker Aedes, TypeScript policy và SQLite trên loopback; kiến trúc thực tế tại [02_Kien_truc_hien_hanh](../00_Tong_quan/02_Kien_truc_hien_hanh.md). CellGuard nghiên cứu identity tầng ứng dụng, quyền publish/subscribe theo topic và cảnh báo rule. Không gửi lệnh điều khiển AGV/PLC, không triển khai 5G Core, không thay thế xác thực thuê bao 5G, không dùng mạng sản xuất. Kịch bản AGV là lựa chọn để kiểm chứng giả thuyết; ví dụ triển khai 5G riêng tại Toshiba do Viettel High Tech công bố chỉ hỗ trợ bối cảnh ứng dụng, không xác nhận pain point, khả năng tích hợp hay nhu cầu thị trường [R12].

## 2. Câu hỏi và mục tiêu đo lường

### Câu hỏi nghiên cứu chính

**RQ:** Trong một testbed IIoT có luồng telemetry MQTT qua mạng IP/5G riêng mô phỏng hoặc lab, một policy gắn danh tính ứng dụng với quyền topic và rule cảnh báo có thực thi đúng các quyết định truy cập đã định nghĩa, đồng thời tạo ra cảnh báo có thể giải thích cho các sai lệch được cài nhãn hay không?

### Câu hỏi phụ

| ID | Câu hỏi | Đối tượng đo | Phương pháp dự kiến | Điều chưa được phép kết luận |
|---|---|---|---|---|
| SQ1 | Broker có cho phép/từ chối đúng theo danh tính, hành động publish/subscribe, topic và trạng thái thiết bị không? | Tỷ lệ quyết định khớp expected outcome; số trường hợp trái quyền được chấp nhận; số yêu cầu hợp lệ bị từ chối | Ma trận kịch bản có ground truth; chạy baseline static ACL và cấu hình CellGuard | Không suy rộng từ bộ test nhỏ sang bảo đảm an ninh production |
| SQ2 | Các rule có phát cảnh báo cho hành vi bất thường đã gắn nhãn, và cảnh báo có nêu được lý do kiểm tra không? | TP/FP/FN/TN; precision, recall, F1 và false-positive rate; tỷ lệ cảnh báo có rule ID, quan sát và thời điểm | Tạo dữ liệu tổng hợp bình thường và kịch bản lệch ngưỡng; đối chiếu nhãn và giải thích | Không gọi mọi cảnh báo là tấn công; không gọi rule threshold là AI/ML |
| SQ3 | Enforcement/monitoring thêm độ trễ nào so với baseline trong môi trường thử đã công bố? | Median, p95 latency; thông lượng hoặc CPU/RAM nếu thu được ổn định; số lần chạy | Đo cùng tải, máy, broker, phiên bản, QoS và điều kiện mạng; báo cáo số mẫu và phân tán | Không khẳng định hiệu năng 5G radio nếu chỉ dùng localhost/Ethernet/Wi-Fi/testbed mô phỏng |

### Giả thuyết làm việc (chưa phải kết quả)

- **H1:** Với tập ca kiểm thử đã định nghĩa, CellGuard có thể áp dụng đúng policy theo identity–action–topic khi authorization service khả dụng và cấu hình broker đúng.
- **H2:** Các rule được định trước có thể phát hiện một phần sai lệch tổng hợp đã gắn nhãn; tỷ lệ cảnh báo sai phụ thuộc ngưỡng, tải và phân bố dữ liệu.
- **H3:** Đường đi qua policy service/monitor có thể làm thay đổi latency so với static ACL; độ lớn và tính chấp nhận được phải đo, không dự đoán trước.

Không viết H1–H3 như kết quả đã đạt. Prototype source có trong repo, nhưng H1–H3 vẫn là giả thuyết cho đến khi có raw run evidence và phân tích được kiểm tra.

## 3. Tổng hợp nền tảng lý thuyết

### 3.1 Định danh, Zero Trust và điểm thực thi

NIST SP 800-207 mô tả Zero Trust Architecture như tập nguyên tắc/kiến trúc để không mặc nhiên tin cậy chỉ vì một chủ thể nằm trong mạng nội bộ; việc truy cập cần được quyết định và kiểm soát theo chính sách. Trong CellGuard, cách ánh xạ giới hạn là: policy decision logic đánh giá identity, trạng thái thiết bị, hành động và tài nguyên/topic; broker hoặc enforcement adapter là điểm thực thi; dashboard chỉ hiển thị kết quả và **không** là lớp chặn truy cập [R02]. Không tuyên bố CellGuard “triển khai đầy đủ Zero Trust”: prototype chỉ thử một lát cắt policy enforcement.

NISTIR 8259A cung cấp baseline năng lực an ninh thiết bị IoT (ví dụ định danh thiết bị, bảo vệ dữ liệu, giới hạn truy cập giao diện, cập nhật phần mềm và nhận biết trạng thái an ninh). Đây là hướng dẫn để hình thành yêu cầu; không phải bằng chứng rằng một nhà máy cụ thể đang thiếu năng lực nào, và không có nghĩa dự án phải triển khai đủ toàn bộ baseline [R04].

### 3.2 Identity ứng dụng khác identity thuê bao 5G

3GPP TS 33.501 quy định kiến trúc và thủ tục bảo mật cho 5G System. CellGuard nằm ở tầng ứng dụng/broker, dùng thông tin xác thực ứng dụng của client MQTT và policy của đề tài. Không suy diễn MQTT client ID hoặc credential của prototype thành SUPI/SUCI, SIM identity hay xác thực 5G AKA; cũng không tuyên bố CellGuard sửa/thay thế 5G Core [R05]. Khi trích điều khoản 3GPP trong bản báo cáo cuối, Hiền Đức cần ghi đúng release và clause từ bản spec được nhóm dùng; trang 3GPP hiện liệt kê phiên bản theo release và đang chịu change control [R05].

### 3.3 MQTT và lớp policy

OASIS mô tả MQTT là giao thức truyền tải publish/subscribe client–server, nhẹ và không phụ thuộc nội dung payload; QoS nói về mức bảo đảm chuyển giao thông điệp, không đồng nghĩa quyền được phép publish/subscribe [R14]. MQTT 5.0 cũng mô tả server nên kiểm tra authorization của client sau authentication và có đề cập quyền dùng Client Identifier/session; việc cấp quyền theo topic chi tiết và failure behavior cần xác minh ở broker cụ thể, không được suy ra chỉ từ giao thức [R14, R17–R20].

Do đó, mỗi test policy ghi tối thiểu: **subject/device identity × action × resource/topic × expected effect × reason**. Cần kiểm tra cả publish và subscribe, wildcard, client chưa đăng ký, thiết bị bị thu hồi, policy API mất kết nối, session/subscription tồn dư, cache và broker restart. EMQX/Mosquitto khác nhau về extension, phiên bản, edition và cách đồng bộ policy; phải khóa cấu hình/runtime trước khi tuyên bố hành vi fail-closed [R17–R20].

### 3.4 Phát hiện sai lệch và đánh giá

Trong phạm vi này, “behavior alert” là cảnh báo rule-based dựa trên dấu hiệu định trước (ví dụ rate vượt ngưỡng hoặc topic nằm ngoài profile). Nó không tự xác nhận nguyên nhân, danh tính tác nhân hay ý đồ tấn công. Chỉ đánh giá bằng dữ liệu tổng hợp có ground-truth labels; báo cáo confusion matrix/precision/recall/F1 và false-positive rate cùng ngữ cảnh, vì metric phụ thuộc class distribution và ngưỡng [R23]. Với tập nhỏ, kèm số lượng tuyệt đối TP/FP/FN/TN; không chỉ báo một tỷ lệ.

## 4. Ma trận bằng chứng và độ mạnh phát biểu

| Mệnh đề | Nguồn hiện có | Mức hỗ trợ | Cách viết được chấp nhận |
|---|---|---|---|
| 5G riêng có ví dụ triển khai công nghiệp được công bố tại Việt Nam | Thông cáo Viettel High Tech về Toshiba [R12], tin Pegatron qua cổng MIC [R42] | Hai ví dụ sự kiện; một nguồn nhà cung cấp, một nguồn nhà nước tường thuật | “Viettel High Tech công bố…” / “cổng MIC tường thuật…”; không suy rộng adoption |
| An ninh thiết bị IoT cần xem xét các năng lực nền tảng | NISTIR 8259A [R04] | Hướng dẫn kỹ thuật | “NIST đề xuất baseline làm điểm khởi đầu…” |
| 5G System có kiến trúc/thủ tục bảo mật riêng | 3GPP TS 33.501 [R05] | Tiêu chuẩn viễn thông; ghi release/clause cụ thể | “TS 33.501 quy định…” |
| MQTT dùng mô hình publish/subscribe và QoS là delivery semantics | OASIS MQTT 5.0 [R14] | Tiêu chuẩn giao thức | “MQTT định nghĩa…”; không đồng nhất QoS với authorization |
| Các sản phẩm thương mại công bố tính năng OT visibility/anomaly | Tài liệu hãng [R38–R41] | Mô tả của nhà cung cấp | “Nhà cung cấp mô tả…”; không gọi là benchmark độc lập |
| Người dùng tại nhà máy cần CellGuard | Chưa có phỏng vấn/primary evidence trong workspace | Chưa được hỗ trợ | Chỉ gọi là giả thuyết cần discovery |
| CellGuard giảm tấn công/độ trễ hoặc hơn giải pháp khác | Chưa có implementation và kết quả tái lập | Chưa được hỗ trợ | Không đưa vào kết luận hay phần impact như sự thật |
| Nghiên cứu CellGuard mới/đầu tiên | Related-work chưa đầy đủ; R13 chưa đọc toàn văn | Chưa được hỗ trợ | Tránh “mới nhất/đầu tiên”; mô tả đóng góp dự kiến một cách hẹp |

## 5. Đóng góp nghiên cứu khả thi

Đóng góp dự kiến, có thể bảo vệ nếu nhóm triển khai và lưu kết quả:

1. Một policy model có thể kiểm tra được cho MQTT, gắn application device identity với quyền publish/subscribe theo topic và trạng thái thiết bị.
2. Một bộ kịch bản lab/synthetic có expected outcome và nhãn để kiểm tra allow/deny, thu hồi identity, policy-service outage và một số rule deviation.
3. Một so sánh có giới hạn với static ACL về correctness, alert metrics và latency trong môi trường/phiên bản được ghi rõ.

Đây là đóng góp prototype/đánh giá trong testbed, không phải giải pháp đạt chứng nhận, bảo đảm toàn diện cho OT, hoặc chứng minh hiệu quả trên mạng nhà máy thật. Vendor products đã mô tả các khả năng visibility/anomaly gần kề; do đó novelty phải nằm ở câu hỏi, cấu hình, data/scenario và đánh giá thực hiện được, không thể chỉ dựa vào tên CellGuard [R38–R41].

## 6. Quy trình đọc và cập nhật của Hiền Đức

1. Đọc NIST SP 800-207 để hiểu nguyên tắc, PDP/PEP; ghi 3–5 ghi chú diễn giải của nhóm [R02].
2. Đọc NISTIR 8259A và chọn đúng capability liên quan tới identity/access/data; ghi rõ capability ngoài MVP [R04].
3. Đọc overview/điều khoản liên quan của TS 33.501; chụp lại release và clause chính xác trước khi trích trong báo cáo [R05].
4. Đọc OASIS MQTT 5.0 mục 5.4.2 và phần CONNECT/PUBLISH/SUBSCRIBE; phân biệt protocol rules với broker implementation [R14].
5. Dùng docs broker đúng version/edition để điền authorization chain, no-match, backend failure, cache và session revoke vào ADR, sau khi M3 xác nhận bản chạy [R17–R20].
6. Với R13, chỉ cập nhật related-work sau khi có toàn văn và đọc method, data, baselines, metrics, limitations; trước đó chỉ để trạng thái metadata-only [R13].
7. Sau mỗi nguồn, ghi tác giả/cơ quan, năm/version, URL, ngày truy cập, phần đọc, claim hỗ trợ và giới hạn vào [Evidence Register](01_Evidence_Register.md) hoặc [Reference Register](../03_So_khao/02_References/Reference_Register.md).

## 7. Nguồn chính

- [R02 — NIST SP 800-207, Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final)
- [R04 — NISTIR 8259A, IoT Device Cybersecurity Capability Core Baseline](https://csrc.nist.gov/pubs/ir/8259/a/final)
- [R05 — 3GPP TS 33.501, specification details and versions](https://portal.3gpp.org/desktopmodules/Specifications/SpecificationDetails.aspx?specificationId=3169)
- [R12 — Viettel High Tech, triển khai 5G Private tại Toshiba](https://viettelhightech.com.vn/viettel-high-tech-trien-khai-thanh-cong-mang-5g-private-tai-nha-may-toshiba)
- [R42 — Cổng Make in Viet Nam/MIC, Pegatron dùng 5G riêng](https://makeinvietnam.mic.gov.vn/baiviet/Doi-tac-Apple-dung-mang-rieng-5G-tai-Viet-Nam-BW7Tdoq9Ke)
- [R43–R47 — ITU-T, 5G-ACIA, IEEE/Sensors surveys và VietnamNet](../03_So_khao/02_References/Reference_Register.md#r43)
- [R13 — DOI 10.1016/j.comcom.2026.108634](https://doi.org/10.1016/j.comcom.2026.108634) — metadata đã ghi nhận; chưa đọc toàn văn.
- [R14 — OASIS MQTT Version 5.0](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)
- [R17–R20 — Broker docs và license notes](../03_So_khao/02_References/Reference_Register.md)
- [R23 — scikit-learn model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html)
- [R38–R41 — vendor prior-art docs](../03_So_khao/02_References/Reference_Register.md)

## 8. Trạng thái học thuật tại ngày 19/12

- **Hoàn tất trong workspace:** phạm vi nghiên cứu, RQ/SQ, giả thuyết chưa kiểm chứng, lý thuyết nền, cách đo, giới hạn claim, ma trận bằng chứng, review thị trường Việt Nam, draft proposal Markdown và source prototype.
- **Chưa thể hoàn tất thay nhóm:** xác nhận nhu cầu người dùng/consent; đối chiếu thông tin UTH, Team 04 và lĩnh vực CellGuard với portal; xác nhận authorship/contribution; chạy và lưu kết quả test; đọc toàn văn R13 trước khi mô tả method/result. Đây là dữ kiện thực tế cần thành viên cung cấp, không thể suy đoán hoặc tạo giả.
- **Điều kiện cập nhật:** mọi kết quả mới cần raw evidence, ngày, cấu hình/phiên bản, người ghi nhận và giới hạn suy rộng; mọi thay đổi RQ cần phản ánh đồng bộ trong proposal, requirements, scenario matrix và rubric traceability.

### Prompt hỗ trợ đọc toàn văn R13

Chỉ dùng prompt này sau khi có quyền truy cập toàn văn bài báo và cung cấp nội dung cho công cụ AI được nhóm cho phép. Không yêu cầu AI đoán từ tiêu đề/abstract; đối chiếu mọi trích xuất với trang PDF gốc.

```text
Bạn là trợ lý trích xuất bằng chứng cho literature review học thuật. Chỉ dùng bài báo/toàn văn tôi cung cấp bên dưới; không bổ sung kiến thức ngoài nguồn và không suy đoán phần bị thiếu.

Hãy lập bảng gồm: (1) citation metadata; (2) research question/problem; (3) setting và technology layer; (4) data/dataset và cách tạo ground truth; (5) method/algorithm; (6) baseline; (7) metrics; (8) kết quả định lượng chính; (9) limitations/threats to validity; (10) nội dung có liên quan hoặc khác CellGuard (MQTT identity/topic authorization + rule alerts trong testbed IIoT/private 5G).

Với mỗi claim, ghi trang/section/figure/table cụ thể để Hiền Đức kiểm tra lại. Phân biệt nguyên văn, diễn giải và nhận xét của bạn. Nếu bài không nêu một thông tin, ghi “không thấy trong phần được cung cấp”. Không tuyên bố CellGuard mới hơn/tốt hơn và không tự kết luận novelty.

Sau bảng, đề xuất tối đa 3 câu có thể dùng trong related-work; mỗi câu phải có page/section reference và giới hạn suy rộng.

Nội dung bài báo:
[DÁN TOÀN VĂN HOẶC PHẦN CÓ QUYỀN CHIA SẺ VÀO ĐÂY]
```
