# CellGuard 5G · Hướng dẫn báo cáo

Trang `/rev-wic` là bản đối chiếu nội bộ, không phải biểu mẫu nộp. Căn cứ [Đề án WIC-2026](https://revwic.vn/uploads/docs/202612-21067c58-de-an-wic-2026.pdf) §3.2–3.3, §4–6 và [các biểu mẫu của BTC](https://revwic.vn/#dang-ky), đối chiếu 18/12/2026. Google Form yêu cầu đăng nhập khi kiểm tra. Không suy luận định dạng upload từ bản thảo Markdown.

## Thuyết trình ngắn

1. **0:00–0:30.** Khi xe đi từ kho sang chuyền, quyền kết nối mạng không đồng nghĩa với quyền gửi vào mọi topic. Người vận hành cần truy vết bản tin bị từ chối. Nhu cầu là giả thuyết; chưa có bằng chứng phỏng vấn trong repo.
2. **0:30–1:15.** Gửi hợp lệ rồi gửi sai topic. Chỉ ra CONNECT thành công, PUBLISH bị từ chối và số bản tin mà client giám sát nhận. Không dùng PUBACK đơn lẻ làm bằng chứng giao nhận.
3. **1:15–2:00.** Gửi 8 tin, mở bằng chứng, cách ly, kiểm tra ngay, khôi phục. Điều kiện cảnh báo là trên 5 lượt gửi được phép trong 3 giây theo thiết bị; mỗi lượt chạy sinh tối đa một cảnh báo mỗi thiết bị. Không tự gán tấn công hoặc điều khiển xe.
4. **2:00–2:30.** So sánh ACL ban đầu với quyền sau thay đổi. Đề xuất đo trên cung đường giống nhau với Wi-Fi, 4G và 5G riêng nếu có mạng thử được phép. Nếu Wi-Fi đủ tốt với chi phí thấp hơn, không bắt buộc dùng 5G.

## Kiến trúc và tái lập

Next.js nhận yêu cầu từ UI, mở broker Aedes tạm thời ở cổng TCP ngẫu nhiên trên 127.0.0.1. Client MQTT.js dùng khóa ngẫu nhiên theo lượt; lab không cấp phát credential lâu dài. Broker kiểm tra CONNECT và quyền PUBLISH/SUBSCRIBE. Client quan sát nhận telemetry, đối chiếu run ID, thiết bị, số thứ tự và topic. Phiên kết thúc sau lượt, không kiểm chứng việc cắt phiên dài hạn. SQLite ghi decisions sau exchange được observer xác nhận và bảng `runs` giữ trạng thái `running/completed/failed`; run lỗi chỉ lưu class lỗi, không lưu error message/secret. ACL tĩnh là đối chứng tính trên cùng yêu cầu, không phải hai lần đo broker độc lập.

- `GET /health` kiểm tra API và truy vấn SQLite. `on-demand` không phải một broker chạy thường trực.
- `GET /api/lab` lấy ảnh chụp hiện tại; `?view=export` xuất lịch sử JSON. `POST /api/lab`: `bootstrap`, `run`, `fleet`.
- `GET /api/devices`, `POST /api/devices`: `register`, `status`. `POST /api/policies`: `policy`. Gửi version hiện tại để tránh ghi đè thay đổi.
- `GET /api/decisions`: phân trang, lọc `action`, `result`, `search`, `deviceId`, `runId`. `GET /api/audit`, `GET /api/alerts`, `POST /api/alerts`: `ack`.
- Ghi từ UI cùng origin, JSON, header `X-CellGuard: lab`. Đây không phải xác thực tài khoản. Chỉ dùng trên máy cá nhân tin cậy.

Export JSON có manifest version/revision nếu cung cấp, Node, OS/platform, kiến trúc, loopback/Aedes/MQTT/QoS, config, counts và run status. Người chạy cần ghi thêm CPU/RAM, operator, tải, repetitions, transport, command, lỗi quan sát được, giới hạn và file JSON. Chỉ số latency là thời gian thực thi hàm chính sách, không phải độ trễ đầu cuối hay hiệu năng vô tuyến. Metrics dashboard tích lũy qua SQLite và có thể trộn run/scenario; chưa phải controlled comparison. Zone là trường cấu hình logic, không phải định vị hoặc handover giữa cell. Không dùng kết quả localhost để khẳng định hiệu năng mạng.

## Khai báo trước khi nộp

Đội tự xác nhận đóng góp, trường, vai trò và ký WIC-01/WIC-02. Kilo AI đã hỗ trợ đối chiếu thể lệ, thiết kế, tạo mã, hình SVG, kiểm thử và soạn nội dung. Các thành viên cần mô tả đúng phần đã tự làm, rà soát và giải thích được. Giao diện tham khảo cách tổ chức [shadcn Dashboard](https://ui.shadcn.com/examples/dashboard) và [TailAdmin Next.js](https://tailadmin.com/nextjs), không nhập mã template. Hình xưởng là minh họa, không phải ảnh hiện trường.

Đối chiếu `package-lock.json` và giấy phép trước phân phối: Next.js, React, React DOM, Aedes, MQTT.js, Zod (MIT); Lucide React (ISC theo metadata npm; kiểm tra thêm thông báo bản quyền icon); Be Vietnam Pro (OFL-1.1). Danh sách này không thay cho kiểm kê phụ thuộc bắc cầu hoặc xác nhận quyền của đội. Không đưa MSSV, số điện thoại, chữ ký hay bản ghi phỏng vấn riêng tư vào repo công khai.
