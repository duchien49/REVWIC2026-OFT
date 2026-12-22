# CellGuard 5G · Hướng dẫn báo cáo

Trang `/rev-wic` là bản đối chiếu nội bộ, không phải biểu mẫu nộp. Căn cứ [Đề án WIC-2026](https://revwic.vn/uploads/docs/202612-21067c58-de-an-wic-2026.pdf) §3.2–3.3, §4–6 và [các biểu mẫu của BTC](https://revwic.vn/#dang-ky), đối chiếu 18/12/2026. Google Form yêu cầu đăng nhập khi kiểm tra. Không suy luận định dạng upload từ bản thảo Markdown.

## Thuyết trình ngắn

1. **0:00–0:30.** Khi xe đi từ kho sang chuyền, quyền kết nối mạng không đồng nghĩa với quyền gửi vào mọi topic. Người vận hành cần truy vết bản tin bị từ chối. Nhu cầu là giả thuyết; chưa có bằng chứng phỏng vấn trong repo.
2. **0:30–1:15.** Gửi hợp lệ rồi gửi sai topic. Chỉ ra CONNECT thành công, PUBLISH bị từ chối và số bản tin mà client giám sát nhận. Không dùng PUBACK đơn lẻ làm bằng chứng giao nhận.
3. **1:15–2:00.** Chạy “Gửi vượt tần suất” và “Gửi bù sau gián đoạn” trên hai xe khác nhau để không trộn cửa sổ. Cả hai gửi dồn 8 tin. Trong **Cảnh báo**, mở bằng chứng, bấm phát lại và đối chiếu thời điểm tạo với thời điểm broker nhận. Ngưỡng là trên 5 publish được phép trong 3 giây, tối đa một cảnh báo mỗi thiết bị/lượt. Phân loại chỉ để giải thích, không tự cô lập thiết bị.
4. **2:00–2:30.** Trong **Thiết bị**, mở “Xem trước tác động” (tối đa 100 publish gần nhất, giả định danh tính hợp lệ). Thử cách ly, kiểm tra ngay rồi khôi phục. **Nhật ký → Lượt chạy** cho xem lại dữ liệu đã lưu hoặc tải JSON riêng. Phát lại chỉ thay đổi vị trí đọc, không gửi MQTT.

## Kiến trúc và tái lập

Next.js mở Aedes tạm thời ở cổng TCP ngẫu nhiên trên 127.0.0.1. Credential chỉ có hiệu lực trong lượt. So sánh nhãn trước khi chạy với quyết định, CONNACK/PUBACK/SUBACK và số lần client giám sát nhận từng publish theo run, thiết bị, topic, sequence. Chờ tối đa 2 giây cho số tin mong đợi rồi quan sát thêm 60 ms; không thể loại trừ giao trễ sau khi đóng phiên. Phân biệt số lần nhận, tin duy nhất, tin trùng, thiếu và sai thứ tự. Không kiểm chứng phiên dài hạn. ACL tĩnh là đối chứng tính trên cùng yêu cầu, không phải hai broker độc lập.

Mỗi database nên dùng với **một tiến trình lab**. SQLite tạo `running` trước khi gửi. Trạng thái `completed` hoặc `terminated_early`, quyết định, thiết bị mới, cảnh báo và liên kết `alert_evidence` được chốt chung một transaction. Cửa sổ của từng lab giữ mã lượt, mã thiết bị và số thứ tự để không lấy nhầm bản tin cùng thời điểm từ kết nối khác. Khi đóng kết nối hoặc mở lại sau khi tiến trình sở hữu đã dừng, lượt chưa chốt được đánh dấu `interrupted`, không tự thử lại. Không nối cửa sổ RAM qua lần khởi động. Cảnh báo cũ chưa lưu liên kết có `exact=false`, không dùng để chứng minh truy vết chính xác.

Lượt `failed` không cộng vào dashboard. Nếu đã có kết quả nhưng ba lớp kiểm chứng không khớp, xem `diagnostics` trong lượt hoặc `failedExchanges` trong bản xuất tổng. Đây là các sự kiện không có Decision ID chính thức. Khi báo cáo thực nghiệm, phải công bố và phân tích cả các lượt lỗi; không đánh giá độ chính xác chỉ dựa trên các lượt thành công. Lỗi kết nối trước khi thu đủ dữ liệu có thể chỉ có `failureType`.

- `GET /health` kiểm tra API và truy vấn SQLite. `on-demand` không phải một broker chạy thường trực.
- `GET /api/lab` lấy ảnh chụp hiện tại; `?view=export` xuất lịch sử JSON. `POST /api/lab`: `bootstrap`, `run`, `fleet`.
- `GET /api/devices`, `POST /api/devices`: `register`, `status`. `POST /api/policies`: `policy`. Gửi version hiện tại để tránh ghi đè thay đổi.
- `GET /api/decisions`: phân trang, lọc `action`, `result`, `search`, `deviceId`, `runId`. `GET /api/audit`, `GET /api/alerts`, `POST /api/alerts`: `ack`.
- `GET /api/evidence?alertId=...` trả bản tin theo thứ tự ID. `GET /api/runs?offset=0&limit=10` liệt kê lượt. `GET /api/runs?runId=...&view=export` tải đúng lượt và cấu hình; nếu cảnh báo dùng cả lượt trước thì cần thêm evidence hoặc export toàn bộ.
- Ghi từ UI cùng origin, JSON, header `X-CellGuard: lab`. Đây không phải xác thực tài khoản. Chỉ dùng trên máy cá nhân tin cậy.

Export JSON có manifest version/revision nếu cung cấp, Node, OS/platform, kiến trúc, loopback/Aedes/MQTT/QoS, config, counts và run status. Người chạy cần ghi thêm CPU/RAM, operator, tải, repetitions, transport, command, lỗi quan sát được, giới hạn và file JSON. Chỉ số latency là thời gian thực thi hàm chính sách, không phải độ trễ đầu cuối hay hiệu năng vô tuyến. Metrics dashboard tích lũy qua SQLite và có thể trộn run/scenario; chưa phải controlled comparison. Zone là trường cấu hình logic, không phải định vị hoặc handover giữa cell. Không dùng kết quả localhost để khẳng định hiệu năng mạng.

## Đối chứng mô phỏng

Trong **Đánh giá → Thí nghiệm mạng**, nhập hai bộ độ trễ, jitter, gián đoạn và seed. Nhãn Wi-Fi/4G/5G/Ethernet chỉ là mô tả. Chạy trên trình duyệt, không dùng database hoặc thay đổi mạng. Năm kịch bản tổng hợp có nhãn cố định; cùng lịch tạo tin và chuỗi nhiễu được dùng cho cả hai cấu hình. Đọc chỉ số cùng độ phủ vì “chưa rõ” không phải âm tính. JSON thí nghiệm tách khỏi JSON lượt MQTT. Dùng cùng cấu hình, seed và phiên bản mã để tái lập. Không dùng mô phỏng này để kết luận 5G vượt Wi-Fi.

`npm run demo recovery` kiểm tra kịch bản MQTT độc lập trong RAM: thời điểm tạo mẫu được mô phỏng cách nhau 1 giây trước kết nối, không có sự kiện mất sóng thật. Cờ lịch sử chỉ được dùng làm ngữ cảnh trong lab tin cậy; trước pilot cần nguồn thời gian và sự kiện mạng độc lập.

## Khai báo trước khi nộp

Đội tự xác nhận đóng góp, trường, vai trò và ký WIC-01/WIC-02. Kilo AI đã hỗ trợ đối chiếu thể lệ, thiết kế, tạo mã, hình SVG, kiểm thử và soạn nội dung. Các thành viên cần mô tả đúng phần đã tự làm, rà soát và giải thích được. Giao diện tham khảo cách tổ chức [shadcn Dashboard](https://ui.shadcn.com/examples/dashboard) và [TailAdmin Next.js](https://tailadmin.com/nextjs), không nhập mã template. Hình xưởng là minh họa, không phải ảnh hiện trường.

Đối chiếu `package-lock.json` và giấy phép trước phân phối: Next.js, React, React DOM, Aedes, MQTT.js, Zod (MIT); Lucide React (ISC theo metadata npm; kiểm tra thêm thông báo bản quyền icon); Be Vietnam Pro (OFL-1.1). Danh sách này không thay cho kiểm kê phụ thuộc bắc cầu hoặc xác nhận quyền của đội. Không đưa MSSV, số điện thoại, chữ ký hay bản ghi phỏng vấn riêng tư vào repo công khai.
