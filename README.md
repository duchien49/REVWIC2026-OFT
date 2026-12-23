# CellGuard 5G · OFT Team

Bảo mật thông tin giữa các thiết bị trong quy trình sản xuất ở khu công nghiệp.

[Mục lục tài liệu dự án và hồ sơ WIC](docs/README.md) · [Thông tin đội](docs/07_Team_Administration/Team_Information.md)

Demo giám sát quyền MQTT cho xe AGV mô phỏng. Không kết nối 5G Core, SIM, PLC hoặc hệ thống OT thật. Chỉ chạy trên máy tin cậy, một tiến trình Node.js; không có đăng nhập quản trị hay TLS. Không đưa cổng lab lên Internet.

## Chạy ứng dụng

Cần Node.js 24.15+ và npm. Chạy ở thư mục chứa `package.json`:

```sh
npm ci
npm run dev
```

Mở `http://127.0.0.1:3000`. Khi trình bày, dừng dev bằng Ctrl+C, dùng `npm run build` rồi `npm start`. Không cần cài MQTT broker, Docker hay Python. Có thể đổi cổng bằng `npm run dev -- --port 3100`.

Lần mở đầu tạo 30 AGV và chạy một lượt tổng hợp. SQLite lưu thiết bị, quyết định, cảnh báo và nhật ký trong `cellguard.sqlite3`. Muốn tách buổi demo, đặt biến môi trường `CELLGUARD_DB` là đường dẫn tuyệt đối tới database mới trước khi chạy hoặc dùng `:memory:` để bỏ dữ liệu khi tắt. Xem `.env.example`; Next.js đọc `.env.local` ở `src/backend/`. Mỗi lần khởi động lại sẽ mất cửa sổ đếm tần suất trong RAM.

## Trình diễn

Mở `http://127.0.0.1:3000/rev-wic` để xem bản tổng quan, vai trò 5G, trọng số ba vòng, chín mục WIC-02 và link biểu mẫu BTC. Xem [kịch bản 2 phút 30 giây và API](docs/05_Project_Documentation/Demo_Guide.md).

1. Trên **Tổng quan**, chọn AGV-01, chạy gửi hợp lệ. Client quan sát phải nhận được một bản tin. Đổi sang gửi sai topic: kết nối được nhưng publish bị chặn.
2. Chạy gửi vượt tần suất. Trong **Cảnh báo**, mở bằng chứng, chọn quản lý xe, cách ly và kiểm tra ngay. Khôi phục và kiểm tra lại. Xác nhận cảnh báo là thao tác riêng.
3. Trong **Thiết bị**, đăng ký `GW-42`, tắt quyền gửi và kiểm tra. Quản trị viên có thể tra trạng thái trước/sau ở **Nhật ký → Quản trị**.
4. Chạy **Đội xe** 30, 50 hoặc 100 client, xem **Đánh giá** và xuất JSON. Số quyết định bao gồm cả CONNECT, không phải số bản tin. Sơ đồ chỉ minh họa ba xe, không đo vị trí.
5. So sánh **Gửi vượt tần suất** và **Gửi bù sau gián đoạn** trên hai xe khác nhau. Mở **Cảnh báo → Xem bằng chứng → Phát lại** hoặc **Nhật ký → Lượt chạy** để tải JSON từng lượt. **Đánh giá → Thí nghiệm mạng** chạy đối chứng ngoại tuyến theo seed, không phải đo Wi-Fi/5G thực tế.

## Cấu trúc

- `src/backend/app/`: Next.js App Router, trang và HTTP Route Handlers chạy trên Node.js.
- `src/backend/src/`: `api`, `middleware`, `dto`, `schemas`, `services`, `infra`, `repositories`.
- `src/frontend/src/`: React, `entities`, `types`, `hooks`, `screens`, `components`, `services`, `styles`.
- `src/client/simulator.ts`: MQTT.js, thiết bị giả lập. `config/lab.ts`: ngưỡng, kịch bản và quy mô.
- [`docs/`](docs/README.md): tài liệu dự án, hồ sơ WIC và tài liệu lưu trữ.
- [`CellGuard_Deliverables/`](CellGuard_Deliverables/README.md): đường dẫn tương thích cho bản Word dự thảo.

## Kiểm tra

```sh
npm run typecheck
npm run format:check
npm test
npm run build
npm run test:e2e
npm run demo wrong_topic
npm run demo recovery
npm run demo 100
```

Playwright dùng Google Chrome và cổng 3105. Đặt `PW_CHANNEL=msedge` nếu dùng Edge. CLI `demo` và E2E dùng SQLite trong RAM, không thay đổi hồ sơ demo chính.
