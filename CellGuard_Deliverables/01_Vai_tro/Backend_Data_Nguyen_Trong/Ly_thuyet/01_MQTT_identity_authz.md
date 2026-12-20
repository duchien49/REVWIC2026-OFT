# M3 theory 1 — MQTT, identity, authentication, authorization
## Kết quả học tập
Giải thích publish/subscribe/topic; phân biệt QoS/authentication/authorization; xác định dữ liệu broker cần gửi; áp dụng least privilege.
## MQTT model
MQTT là protocol publish/subscribe: publisher gửi message theo topic, broker chuyển tiếp tới subscriber có filter phù hợp. OASIS MQTT 5.0 mô tả protocol semantics [R14]. QoS 0/1/2 là delivery assurance, không xác minh identity và không cấp quyền.
MVP cần: identity client; action connect/publish/subscribe; resource topic/filter; context device status/role/policy; outcome allow/deny và internal reason.
## Authentication và authorization
Authentication kiểm tra client/credential để kết nối. Authorization kiểm tra action trên resource. Client ID hoặc username đơn lẻ không tự thành credential an toàn. Mỗi simulator có identity lab riêng; secret lấy từ env/store, không hard-code hoặc log. TLS bảo vệ transport nhưng không tự định nghĩa topic permission.
## Topic access
Mô hình device/role → action → topic allowlist. Test publish lẫn subscribe. Wildcard +/# có thể mở rộng phạm vi; validate và ghi rõ semantics. Default deny khi không match. Lưu reason nội bộ; client không cần biết policy details.
## Lifecycle và evidence
Client connect, authenticate, sau đó publish/subscribe; broker thi hành. Paho cần network loop để xử lý network/callbacks; docs mô tả publish/wait_for_publish và lifecycle [R15]. Kiểm tra success/deny qua client, broker log và decision audit.
## Tự kiểm tra
- Vì sao QoS 2 không đồng nghĩa được phép?
- Vì sao test subscribe lẫn publish?
- Device active nhưng topic lạ thì policy nào quyết định?
- Nếu authz API lỗi, broker xử lý thế nào?
Nguồn: [MQTT](../../../03_So_khao/02_References/Reference_Register.md#r14), [Paho](../../../03_So_khao/02_References/Reference_Register.md#r15).