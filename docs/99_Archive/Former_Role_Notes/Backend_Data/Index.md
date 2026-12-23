# Nguyễn Trọng — M3 Backend/Data

**Cơ sở đào tạo:** Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh (UTH). **Đề tài:** CellGuard — an ninh mạng và kỹ thuật dữ liệu cho IIoT trong bối cảnh 5G riêng.
M3 sở hữu luồng MQTT request → policy decision → persistence/audit. Ưu tiên correctness, deny-by-default, secret handling và API contract.
## Học theo thứ tự
1. [MQTT, identity, authn/authz](MQTT_Identity_Notes.md)
2. [Policy enforcement](Policy_Notes.md)
3. [Data, secrets, audit](Data_and_Audit_Notes.md)
4. [Vai trò M3](Role.md)
5. Tools: [stack backend đang chạy](Stack_Notes.md). Python/Paho, FastAPI, EMQX/Mosquitto và Docker bên dưới là tài liệu lựa chọn/so sánh cũ, không phải stack demo hiện hành.
## Bàn giao đầu tiên
Trong repo đã có API/controller, Zod schema, registry/policy, Aedes enforcement, SQLite audit/run store và export. Xem [kiến trúc hiện hành](../../../03_System_Architecture/Current_Architecture.md); còn phải review migration/run records/failure handling và lưu test results ở commit cuối.
