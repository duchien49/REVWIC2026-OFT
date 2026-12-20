# Nguyễn Trọng — M3 Backend/Data

**Cơ sở đào tạo:** Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh (UTH). **Đề tài:** CellGuard — an ninh mạng và kỹ thuật dữ liệu cho IIoT trong bối cảnh 5G riêng.
M3 sở hữu luồng MQTT request → policy decision → persistence/audit. Ưu tiên correctness, deny-by-default, secret handling và API contract.
## Học theo thứ tự
1. [MQTT, identity, authn/authz](Ly_thuyet/01_MQTT_identity_authz.md)
2. [Policy enforcement](Ly_thuyet/02_Policy_Enforcement.md)
3. [Data, secrets, audit](Ly_thuyet/03_Data_Secrets_Audit.md)
4. [Vai trò M3](Vai_tro/M3_Backend_Data.md)
5. Tools: [stack backend đang chạy](Su_dung_tools/01_Stack_Hien_hanh_Node_Next_Aedes_SQLite.md). Python/Paho, FastAPI, EMQX/Mosquitto và Docker bên dưới là tài liệu lựa chọn/so sánh cũ, không phải stack demo hiện hành.
## Bàn giao đầu tiên
Trong repo đã có API/controller, Zod schema, registry/policy, Aedes enforcement, SQLite audit/run store và export. Xem [kiến trúc hiện hành](../../00_Tong_quan/02_Kien_truc_hien_hanh.md); còn phải review migration/run records/failure handling và lưu test results ở commit cuối.
