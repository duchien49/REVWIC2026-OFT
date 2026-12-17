# Kế hoạch tiếp cận người dùng và mẫu phỏng vấn ngắn

**Owner:** Hiền Đức (M1+M2) · **Ngày tạo:** 17/12/2026  
**Trạng thái:** mẫu và quy trình sẵn sàng; chưa có người được liên hệ, cuộc phỏng vấn hay consent record nào được ghi trong workspace.

## 1. Mục đích

Kiểm tra giả thuyết về cách quản lý thiết bị/identity, giới hạn quyền giao tiếp MQTT và xem xét cảnh báo trong một luồng IIoT. Buổi trao đổi có tính khám phá, không phải khảo sát đại diện, kiểm toán doanh nghiệp hay xác nhận thị trường. Một mẫu thuận tiện nhỏ chỉ giúp nhóm hiểu bối cảnh và sửa câu hỏi; không suy rộng tỷ lệ hoặc kết luận cho toàn ngành.

## 2. Ai nên mời

Ưu tiên người từng làm một trong các vai trò sau: kỹ sư OT/IT security; kỹ sư mạng công nghiệp/5G riêng; system integrator; người vận hành gateway/MQTT broker; giảng viên/nghiên cứu viên có kinh nghiệm IIoT/OT. Tránh yêu cầu thông tin mật, sơ đồ mạng, địa chỉ, thông tin thuê bao, tên khách hàng hay log production.

Nếu còn thời gian, mời 3–5 người thuộc ít nhất hai nhóm vai trò khác nhau để nhận diện góc nhìn đối chiếu. Đây là mục tiêu tiếp cận thực tế, **không phải** ngưỡng thống kê hay tiêu chí tuyên bố saturation. Nếu chỉ tiếp cận được 1–2 người, ghi đúng số lượng và xem insight là sơ bộ.

## 3. Tin nhắn mời — bản tiếng Việt

> Chào anh/chị [Tên], em là Hiền Đức, trưởng nhóm sinh viên đang xây dựng đề xuất CellGuard 5G cho REV WIC 2026. Nhóm đang tìm hiểu một giả thuyết ở phạm vi học thuật: cách quản lý danh tính thiết bị và quyền publish/subscribe theo topic MQTT cho telemetry IIoT; hiện nhóm chưa khẳng định đây là vấn đề phổ biến hay nhu cầu đã được xác nhận.  
>  
> Nếu thuận tiện, anh/chị có thể dành khoảng 15–20 phút trao đổi về quy trình và tiêu chí chung từ kinh nghiệm chuyên môn không ạ? Nhóm không cần thông tin mật, tên doanh nghiệp/khách hàng, log, sơ đồ mạng hay dữ liệu vận hành. Em sẽ ghi chú ẩn danh; không ghi âm hoặc trích dẫn nguyên văn nếu chưa xin phép riêng. Anh/chị có thể bỏ qua câu hỏi hoặc dừng bất cứ lúc nào.  
>  
> Nếu anh/chị đồng ý, em xin gửi vài khung giờ phù hợp. Cảm ơn anh/chị đã cân nhắc.

Nếu gửi qua email, dùng subject: **Xin trao đổi 15–20 phút về quản lý định danh và MQTT trong IIoT (đề tài sinh viên)**. Không gửi hàng loạt lặp lại; nếu không phản hồi, tối đa một lời nhắc lịch sự sau 3–5 ngày.

## 4. Kịch bản 15–20 phút

### Mở đầu và consent (1–2 phút)

1. Giới thiệu nhóm, mục đích học thuật và phạm vi giả thuyết.
2. Nói rõ không cần dữ liệu nội bộ/mật, ghi chú sẽ ẩn danh, tham gia tự nguyện, có thể dừng/bỏ qua câu hỏi.
3. Hỏi: “Anh/chị có đồng ý để nhóm ghi chú ẩn danh cho việc hoàn thiện đề xuất không? Nhóm không ghi âm. Nếu muốn trích nguyên văn hoặc nêu tổ chức, nhóm sẽ xin đồng ý riêng trước.”
4. Ghi consent: Có/Không, ngày, hình thức; nếu không đồng ý lưu ghi chú, chỉ cảm ơn và không lưu nội dung trả lời.
5. Chỉ lưu thông tin liên hệ riêng khi cần xếp lịch; không gắn danh tính vào ghi chú phân tích. Hỏi người tham gia nếu họ có yêu cầu về thời gian lưu/xóa; sau khi hoàn tất xác minh và nộp hồ sơ, xóa thông tin liên hệ không còn cần thiết.

### Câu hỏi trung tính (10–14 phút)

1. Vai trò của anh/chị liên quan đến kết nối hoặc bảo mật hệ thống công nghiệp ở mức khái quát như thế nào? Không hỏi tên khách hàng/đơn vị nếu không cần.
2. Trong các hệ thống anh/chị biết, thiết bị/gateway thường được nhận diện và cấp quyền giao tiếp ra sao? Có thể trả lời ở mức quy trình chung.
3. Ai thường quản lý quyền của thiết bị khi thiết bị được thêm, thay đổi vai trò hoặc ngừng sử dụng?
4. MQTT/broker/topic ACL có xuất hiện trong bối cảnh anh/chị làm việc không? Nếu có, phần nào dễ quản lý và phần nào tốn công nhất? Nếu không, nhóm sẽ không mặc định MQTT là giao thức đang dùng.
5. Có tình huống nào khiến anh/chị muốn hạn chế hoặc rà soát thiết bị publish/subscribe sai topic không? Nếu có, xin mô tả tình huống ở mức không nhạy cảm; nếu chưa gặp, ghi “chưa gặp”.
6. Khi có cảnh báo hành vi lệch chuẩn, thông tin nào giúp anh/chị đánh giá nó hữu ích hay nhiễu? (lý do, identity, topic, thời điểm, baseline, mức độ nghiêm trọng…)
7. Nếu policy service hoặc broker mất kết nối, quy trình an toàn thường ưu tiên điều gì? Có khác nhau theo luồng telemetry và luồng điều khiển không?
8. Một công cụ thử nghiệm như vậy cần chứng minh điều gì trước khi đáng để xem xét? (độ đúng allow/deny, false positive, latency, vận hành, tích hợp, chi phí…)
9. Có rủi ro, giả định hoặc góc nhìn nào nhóm đang bỏ sót?

Không hỏi “anh/chị có thấy giải pháp của nhóm hữu ích không?” trước khi hiểu quy trình hiện tại. Không dẫn dắt người trả lời xác nhận một pain point đã được đặt sẵn.

### Kết thúc (1–2 phút)

- Tóm tắt insight bằng lời của nhóm và hỏi người tham gia có muốn sửa ý hiểu không.
- Hỏi có nguồn công khai nào họ khuyên đọc; không yêu cầu tài liệu nội bộ.
- Cảm ơn; xin phép riêng nếu muốn gửi bản tóm tắt ngắn để xác minh diễn giải.

## 5. Mẫu ghi nhận sau buổi trao đổi

Sao chép mẫu dưới đây cho mỗi buổi. Lưu bằng mã `INT-YYYYMMDD-01`; không lưu họ tên/đơn vị trong bản phân tích nếu không cần.

```text
Mã buổi:
Ngày / hình thức (online, trực tiếp):
Nhóm vai trò (ẩn danh, ví dụ kỹ sư mạng công nghiệp):
Cách tiếp cận / quan hệ với nhóm:
Consent ghi chú ẩn danh: Có / Không
Consent ghi âm: Không thực hiện theo mặc định; nếu có thì cần đồng ý riêng và ghi rõ:
Consent trích dẫn nguyên văn: Chưa / Có riêng (nêu phạm vi):

Quy trình hiện tại được mô tả (paraphrase, không thêm diễn giải):
Vấn đề đã từng gặp (ghi “chưa gặp” nếu không có):
Cách xử lý hiện tại:
Tiêu chí hữu ích / rào cản / trade-off:
Khác biệt giữa telemetry và điều khiển:
Insight phù hợp với RQ:
Ý kiến trái chiều / phản chứng:
Câu hỏi còn mở:

Phân loại evidence: firsthand interview / public source / nhóm suy luận
Trích dẫn dùng được không: Có / Không / Cần xin phép lại
Người ghi chú:
Ghi chú bảo mật hoặc yêu cầu xóa:
```

## 6. Cách đưa vào báo cáo

1. Chỉ nhập dữ liệu sau khi thực sự có buổi trao đổi và có consent phù hợp.
2. Tách nguyên văn, paraphrase và diễn giải của nhóm; đánh dấu rõ loại nào.
3. Báo cáo số người, nhóm vai trò, cách lấy mẫu và thời điểm; không nêu tên nếu không cần hoặc chưa được phép.
4. Dùng lời kể để tinh chỉnh câu hỏi/use case, không coi mẫu nhỏ là prevalence estimate.
5. Cập nhật [Evidence Register](01_Evidence_Register.md): phạm vi người tham gia, claim được hỗ trợ, điều không được hỗ trợ, trạng thái consent.
6. Nếu chưa phỏng vấn trước lúc khóa hồ sơ, ghi trung thực “chưa có primary user evidence; use case là giả thuyết”; nguồn công khai/synthetic không được trình bày như interview.

## 7. Nhật ký mời liên hệ

| ID | Nhóm vai trò | Ngày gửi | Kênh | Phản hồi / lịch | Consent | Ghi chú |
|---|---|---|---|---|---|---|
| — | Chưa có dữ liệu trong workspace | — | — | — | — | Hiền Đức cập nhật sau khi thực sự gửi |

## 8. Trạng thái và việc cần Hiền Đức làm

- **Đã chuẩn bị trong hồ sơ:** mẫu mời, câu hỏi trung tính, hướng dẫn consent, mẫu ghi chú và giới hạn diễn giải.
- **Hiền Đức cần làm ngoài workspace:** chọn người phù hợp, gửi tin mời, xin consent, tổ chức buổi trao đổi và ghi đúng nội dung thực tế. Tôi không gửi thay vì đây là liên hệ với người khác và hiện chưa có sự cho phép gửi tin nhân danh Hiền Đức.
- **Nếu không kịp hoặc không ai phản hồi:** không tạo evidence giả; cập nhật trạng thái thành “chưa phỏng vấn” và tiếp tục dùng giả thuyết cùng nguồn công khai/synthetic có ghi hạn chế.
