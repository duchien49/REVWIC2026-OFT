# Bối cảnh 5G công nghiệp tại Việt Nam và sổ bằng chứng

**Ngày rà soát nguồn:** 19/12/2026  
**Loại tài liệu:** rapid desk review có phạm vi; không phải systematic review, nghiên cứu thị trường định lượng hay xác nhận nhu cầu khách hàng.

## 1. Quyết định nghiên cứu

Giữ lĩnh vực **sản xuất thông minh/khu công nghiệp** làm bối cảnh đề xuất; giữ use case hẹp là **gateway/AGV giả lập gửi telemetry MQTT chỉ đọc**. Đây là lựa chọn để thiết kế và kiểm chứng prototype, chưa phải kết luận rằng nhà máy Việt Nam đang có vấn đề MQTT authorization hoặc sẵn sàng mua CellGuard.

5G chỉ là lớp kết nối tiềm năng khi có yêu cầu được xác nhận về di động, vùng phủ trong khu vực vận hành, mật độ thiết bị, QoS hoặc quản trị mạng riêng. Nếu một tải telemetry tĩnh chạy ổn và chi phí thấp hơn trên Wi‑Fi/Ethernet/4G, đề tài không được tuyên bố rằng 5G là bắt buộc. Trong prototype hiện tại, **không có radio 5G, 5G Core, handover, SIM/AKA hay mạng nhà máy**: broker chỉ mở TCP loopback trên máy chạy demo.

## 2. Cách rà soát và cấp độ bằng chứng

Nguồn được chọn theo năm loại: (1) trang chính thức của cuộc thi để đối chiếu yêu cầu bàn giao; (2) cơ quan nhà nước/báo chí Việt Nam về bối cảnh và rào cản; (3) thông cáo của đơn vị triển khai để tìm ví dụ use case; (4) ITU-T/5G-ACIA cho khung kỹ thuật; (5) bài tổng quan học thuật peer-reviewed cho lý thuyết bảo mật và access control. Tìm theo tên sự kiện, “5G Private Việt Nam nhà máy”, “smart factory 5G Vietnam”, IIoT access control và 5G-IoT security; kiểm tra nguồn/metadata ngày 19/12/2026.

Đây là tìm kiếm có định hướng, không có protocol truy vấn cơ sở dữ liệu khoa học, quy trình sàng lọc độc lập, PRISMA hay đánh giá risk-of-bias. Vì vậy, tài liệu này **không ước tính quy mô thị trường, tỷ lệ triển khai, mức độ phổ biến sự cố, willingness-to-pay hoặc mức giảm sự cố**.

## 3. Bằng chứng bối cảnh Việt Nam

| Bằng chứng | Nguồn và loại | Diễn giải được phép | Không được suy ra |
|---|---|---|---|
| Pegatron tại Hải Phòng công bố thử nghiệm mạng 5G riêng năm 2023; tin của cổng Make in Viet Nam/MIC mô tả một số ứng dụng sản xuất và kế hoạch mở rộng | [R42](../03_So_khao/02_References/Reference_Register.md#r42), bài tường thuật sự kiện | Có ít nhất một ví dụ công khai về thử nghiệm 5G riêng gắn với sản xuất tại Việt Nam | Mức dùng hiện tại, số nhà máy quan tâm, độ tin cậy độc lập, hay nhu cầu bảo vệ MQTT |
| Viettel High Tech công bố hoàn tất hạ tầng tại TIPA/Toshiba Asia ở Đồng Nai; bài viết ngày 02/10/2026 nêu 2 trạm/6 cell, 3 khu vực sản xuất, thử nghiệm nhiều thiết bị và kết nối AGV qua CPE | [R12](../03_So_khao/02_References/Reference_Register.md#r12), thông tin từ nhà cung cấp triển khai | Nêu ví dụ kỹ thuật cụ thể về kết nối thiết bị/AGV trong nhà máy Việt Nam | Không gọi số liệu 500–800 Mbps, ≤15 ms, tỷ lệ đo vùng phủ là kết quả kiểm định độc lập; không suy rộng sang nhà máy khác |
| VietnamNet tường thuật ý kiến tại hội thảo: tự động hóa công nghiệp còn hạn chế; tích hợp private network với cloud/AI/edge/OT phức tạp; triển khai ở một số ngành chuyên biệt còn chậm | [R47](../03_So_khao/02_References/Reference_Register.md#r47), báo chí dẫn ý kiến chuyên gia/doanh nghiệp | Đây là counterevidence nhắc nhóm không giả định adoption tăng nhanh; chuyển thành câu hỏi phỏng vấn về chi phí, tích hợp, năng lực và lợi ích | Không biến ý kiến diễn giả thành thống kê toàn ngành hoặc mô tả một doanh nghiệp cụ thể |
| WIC-2026 yêu cầu nêu vấn đề, người dùng, khoảng trống, giải pháp/kiến trúc, vai trò 5G có cân nhắc công nghệ kết nối khác, tác động, tính khả thi và kế hoạch 30–90 ngày; demo không bắt buộc ở sơ loại | [R01](../03_So_khao/02_References/Reference_Register.md#r01), nguồn ban tổ chức | Định dạng các đầu ra và giữ prototype ở vai trò bằng chứng khả thi | Không dùng điểm rubric như bằng chứng thị trường hoặc kết quả kỹ thuật |

### Kết luận bối cảnh

Các nguồn công khai cho thấy có ví dụ triển khai/thử nghiệm private 5G gắn với sản xuất tại Việt Nam, đồng thời có ý kiến phản ánh rào cản tự động hóa, tích hợp và lợi ích kinh doanh. Hai phía này cùng tồn tại: **có bối cảnh ứng dụng, nhưng bằng chứng hiện tại không đủ để khẳng định thị trường phổ biến hoặc người vận hành cần sản phẩm CellGuard**. Không sử dụng các thông số do nhà mạng/nhà cung cấp công bố làm baseline hiệu năng cho prototype.

## 4. Nền tảng kỹ thuật và nghiên cứu liên quan

1. **Yêu cầu IIoT:** ITU-T Y.4228 đưa ra framework và yêu cầu hạ tầng IIoT cho smart manufacturing; nội dung bao gồm quản lý chính sách truy cập theo người dùng/quyền và yêu cầu tích hợp. Đây là căn cứ thiết kế requirement, không phải chứng nhận rằng prototype tuân thủ toàn bộ recommendation [R43].
2. **Kiến trúc mạng riêng:** 5G-ACIA mô tả các loại NPN và kịch bản manufacturing/industrial park, cùng các lựa chọn triển khai và tách miền OT/IT. Đây là tài liệu liên minh ngành, hữu ích cho kiến trúc và trade-off nhưng không phải đánh giá độc lập [R44].
3. **5G-IoT security:** Ahmed et al. tổng hợp yêu cầu, privacy, security và thách thức 5G-IoT; dùng để mở rộng khung threat, không khẳng định giải pháp cụ thể cho nhà máy Việt Nam [R45].
4. **IoT access control:** Ragothaman et al. tổng quan kiến trúc, mô hình và dynamic policies; bài báo nêu tính dị thể, yêu cầu khác nhau và không có giải pháp “one-size-fits-all”. Điều này hỗ trợ việc thu hẹp phạm vi CellGuard vào một policy problem kiểm thử được [R46].
5. **Prior art gần kề:** Yaker et al. (2026) nghiên cứu anomaly detection dựa trên CoAP trong private 5G core cho Industrial-IoT; metadata/abstract cho thấy hướng nghiên cứu gần với monitoring. Bài dùng CoAP, khác MQTT authorization; nhóm chưa đọc toàn văn trong lần rà soát này nên không so sánh thuật toán hoặc hiệu quả [R13].

## 5. Problem statement có thể bảo vệ

> Trong một testbed IIoT tổng hợp mô phỏng thiết bị/gateway gửi telemetry MQTT, nhóm xây dựng và đánh giá một prototype gắn danh tính thiết bị với quyền publish theo topic, lưu quyết định và hiển thị cảnh báo rule-based có thể truy vết. Nghiên cứu đo tính đúng của quyết định theo kịch bản đã gán nhãn, mức đầy đủ của bằng chứng cảnh báo và chi phí xử lý trong cấu hình được công bố. Bối cảnh private 5G tại Việt Nam tạo động cơ khảo sát kết nối công nghiệp; nhóm chưa có bằng chứng người dùng để kết luận rằng một nhà máy cụ thể cần mua hoặc triển khai CellGuard.

## 6. Giả thuyết và kế hoạch thu thập bằng chứng người dùng

### Giả thuyết chưa xác nhận

- H1: Người quản trị lab có thể diễn giải quyết định MQTT rõ hơn nếu mỗi sự kiện có identity, action, topic, reason code, timestamp và run ID.
- H2: Cần kiểm tra với người vận hành/an ninh mạng xem policy theo topic và truy vết sự kiện có phù hợp với quy trình hiện tại hay không.
- H3: Việc dùng 5G riêng có giá trị với use case chỉ khi người dùng xác nhận mobility/coverage/QoS/quản trị mạng là ràng buộc thực; nếu không, Wi‑Fi/Ethernet/4G có thể phù hợp hơn.

### Việc Hiền Đức cần thực hiện ngoài repo

1. Xin phép người được hỏi; nói rõ mục đích nghiên cứu, quyền bỏ qua câu hỏi/rút lui và cách dùng ghi chú. Không thu thông tin bí mật nhà máy.
2. Phỏng vấn 2–5 người có vai trò phù hợp nếu có thể tiếp cận (OT/IT, quản trị mạng, tích hợp hệ thống, vận hành); đây là mẫu khám phá định tính, không đại diện thị trường.
3. Hỏi về quy trình onboarding/revoke thiết bị, MQTT/topic nếu có, log/evidence hiện tại, sự cố thực tế, ràng buộc vận hành, mạng hiện có và tiêu chí chọn Wi‑Fi/4G/5G. Hỏi mở, không gợi câu trả lời “cần 5G”.
4. Ghi ngày, vai trò ở mức không định danh, consent, câu trả lời đã scrub, quote chỉ khi có phép. Mỗi kết luận phải nối với mã interview/evidence.
5. Nếu không tiếp cận được người phù hợp trước ngày chốt hồ sơ, ghi “primary user evidence chưa có”; dùng public evidence làm bối cảnh và đề xuất discovery trong roadmap.

Biểu mẫu hiện có: [Outreach plan và interview guide](04_Outreach_Plan_va_Mau_phong_van.md), [Evidence Register](01_Evidence_Register.md).

## 7. Mapping sang thiết kế và kiểm chứng CellGuard

| Yêu cầu kiểm chứng | Kịch bản/metric | Evidence bắt buộc | Giới hạn hiện tại |
|---|---|---|---|
| Device identity và topic allowlist | unknown, revoked, wrong topic, allowed topic; correctness/false allow/false deny | run ID, expected label đã khóa, decision log, delivery observer | identity là credential của app giả lập; không phải SIM identity/5G AKA |
| Cảnh báo rate | số publish allowed trong cửa sổ 3 giây, ngưỡng cấu hình 5 | alert record, `windowStartAt`, các decision publish đủ trong cửa sổ, ngưỡng, timestamp | Rule threshold không phân loại attack; run lỗi phải giữ trong run register |
| Reproducibility | metadata export và trạng thái từng run | source revision nếu cung cấp, app/runtime, platform, broker, MQTT/QoS, config, run count, decision count, lỗi dạng class | CPU/RAM, điều kiện máy, operator, repetitions và transport cần người chạy ghi riêng |
| Vai trò của 5G | kiểm tra trên cùng workload qua mạng được phép, nếu có | sơ đồ kết nối, radio/core/version, QoS, vị trí/đường đi, số lần lặp, raw results | code hiện tại chỉ `synthetic-loopback`; không mô phỏng handover hoặc radio |

Danh sách ca test đầy đủ ở [Scenario Matrix](../06_Kiem_chung/01_Scenario_Matrix.md); kiến trúc đang chạy ở [Architecture and data flow](../00_Tong_quan/02_Kien_truc_va_luong_du_lieu.md).

## 8. Câu hỏi research/discovery cần để mở

- Các thiết bị/gateway nào gửi telemetry trong tình huống được phỏng vấn? Dùng MQTT thực tế hay giao thức khác?
- Quyền được cấp theo thiết bị, vai trò, khu vực, topic hay gateway? Ai phê duyệt và thu hồi?
- Họ cần truy vết “ai/thiết bị nào, gửi hành động gì, đến tài nguyên nào, khi nào, policy phiên bản nào” không? Log hiện tại trả lời được những gì?
- Nếu mất policy service, cần fail-closed hay có chế độ an toàn khác? Ai quyết định và rủi ro dừng dây chuyền là gì?
- Nhu cầu di động/vùng phủ/QoS nào không giải quyết được bằng Wi‑Fi/Ethernet/4G? Có thể đo tiêu chí đó mà không can thiệp production không?
- Chi phí tích hợp, tương thích OT, vận hành và bảo trì có thể lớn hơn lợi ích nào? Đây là câu hỏi phỏng vấn, không tự trả lời thay người dùng.

## 9. Nguồn học thuật và kỹ thuật

- [R12 — Viettel High Tech, Toshiba Asia Industrial Products, 02/10/2026](../03_So_khao/02_References/Reference_Register.md#r12) — ví dụ nhà cung cấp công bố.
- [R42 — Cổng Make in Viet Nam/MIC, Pegatron, 20/07/2023](../03_So_khao/02_References/Reference_Register.md#r42) — tin sự kiện triển khai.
- [R43 — ITU-T Y.4228 (08/2024)](../03_So_khao/02_References/Reference_Register.md#r43) — recommendation IIoT.
- [R44 — 5G-ACIA, NPNs for Industrial Scenarios](../03_So_khao/02_References/Reference_Register.md#r44) — white paper ngành.
- [R45 — Ahmed et al. (2024), IEEE Access](../03_So_khao/02_References/Reference_Register.md#r45) — 5G-IoT security survey.
- [R46 — Ragothaman et al. (2023), Sensors](../03_So_khao/02_References/Reference_Register.md#r46) — IoT access-control survey.
- [R47 — VietnamNet, 5G for business](../03_So_khao/02_References/Reference_Register.md#r47) — báo chí và ý kiến chuyên gia.
- [R13 — Yaker et al. (2026)](../03_So_khao/02_References/Reference_Register.md#r13) — abstract/metadata only trong lần rà soát này.

