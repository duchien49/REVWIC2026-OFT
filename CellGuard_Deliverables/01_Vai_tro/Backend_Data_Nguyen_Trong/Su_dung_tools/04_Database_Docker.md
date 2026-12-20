# Công cụ M3 — SQLite/PostgreSQL và Docker Compose

## Database
**SQLite:** bắt đầu cho local prototype đơn máy; schema/migrations và transactions; không commit DB có dữ liệu nhạy cảm [R24].

**PostgreSQL:** cân nhắc khi cần concurrent clients, server deployment, user/role hoặc DB server behavior [R25]. Migrate khi có yêu cầu, không thêm service sớm.

Schema cần primary/unique keys, foreign keys khi phù hợp, UTC timestamps, index theo query thật và synthetic seed data. Không lưu secret trong audit.

## Docker Compose
Compose mô tả services, networks, volumes trong cấu hình để chạy stack cùng nhau [R28]. Chạy riêng từng service trước, rồi tạo compose.yaml.

~~~powershell
docker compose config
docker compose up --build
docker compose ps
docker compose logs -f backend
docker compose down
~~~

Tên service trong logs phải khớp file compose. Lệnh down không xóa named volume mặc định; không dùng lệnh xóa dữ liệu nếu chưa xác nhận volume chỉ chứa data có thể bỏ. Chỉ publish cổng cần thiết, ưu tiên localhost. Không commit secrets trong compose file.

## Migration SQLite sang PostgreSQL
Backup; kiểm tra schema/types; viết migration; nạp seed; so row counts và query; chạy lại cùng scenario; ghi commit và đường rollback.
Nguồn: [SQLite](../../../03_So_khao/02_References/Reference_Register.md#r24), [PostgreSQL](../../../03_So_khao/02_References/Reference_Register.md#r25), [Docker Compose](../../../03_So_khao/02_References/Reference_Register.md#r28).