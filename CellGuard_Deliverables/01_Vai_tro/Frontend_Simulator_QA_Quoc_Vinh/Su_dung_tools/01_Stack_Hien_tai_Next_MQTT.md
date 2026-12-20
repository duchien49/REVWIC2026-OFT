# Công cụ M4 đang dùng: Next.js, React, MQTT.js, Aedes và SQLite

## 1. Stack đã xác nhận từ `package.json`

| Thành phần | Phiên bản khóa trong repo | Vai trò trong demo |
|---|---:|---|
| Node.js | `>=24.15` | Runtime backend; dùng `node:sqlite` |
| Next.js | `16.5.3` | App Router, dashboard và route API |
| React / React DOM | `19.3.1` | Component UI, state và tương tác |
| MQTT.js | `5.18.0` | MQTT client giả lập và client quan sát |
| Aedes | `2.1.0` | Broker tạm thời trong tiến trình lab |
| Zod | `4.6.7` | Kiểm tra schema request/API |
| Playwright | `1.66.1` | E2E theo `config/playwright.config.ts` |
| SQLite | `node:sqlite` của Node | Lưu device, decision, alert, audit và run |

Đây là stack trong repo. Vite, Python/Paho, FastAPI, Docker, EMQX và Mosquitto nằm trong tài liệu/phương án tham khảo cũ, không phải phụ thuộc của demo hiện tại. Nguồn: [Next.js App Router](../../../03_So_khao/02_References/Reference_Register.md#r48), [MQTT.js](../../../03_So_khao/02_References/Reference_Register.md#r49), [Aedes](../../../03_So_khao/02_References/Reference_Register.md#r50), [Node SQLite](../../../03_So_khao/02_References/Reference_Register.md#r51).

## 2. Cách chạy và quan sát

Trong thư mục gốc chứa `package.json`:

```powershell
npm ci
npm run dev
```

Mở `http://127.0.0.1:3000`. Không cần dựng broker ngoài: khi chạy scenario, ứng dụng tạo listener Aedes loopback tạm thời, dùng MQTT.js phát bản tin, kiểm tra decision và client observer nhận telemetry; listener được đóng khi lượt chạy kết thúc.

Đọc luồng theo thứ tự:

1. `src/frontend/src/screens/Dashboard.tsx` và `src/frontend/src/screens/Records.tsx`: điều hướng, bảng, cảnh báo, history, metrics.
2. `src/frontend/src/components/Simulator.tsx`: điều khiển scenario/fleet.
3. `src/frontend/src/services/api.ts`: các lệnh HTTP từ UI.
4. `src/backend/src/api/controller.ts` và `src/backend/src/schemas/input.ts`: route/validation.
5. `src/backend/src/services/lab.ts`: run lifecycle và mô phỏng.
6. `src/backend/src/infra/broker.ts`, `src/backend/src/services/policy.ts`: MQTT flow/enforcement/rate rule.
7. `src/backend/src/repositories/repository.ts`, `src/backend/src/infra/database.ts`: lưu lịch sử, cảnh báo, audit và run.

## 3. Cách M4 sửa UI có kiểm soát

1. Ghi issue theo màn hình, trạng thái UI, dữ liệu mẫu và tiêu chí hoàn tất.
2. Kiểm tra type API trong `src/backend/src/dto/contracts.ts`; không tự đặt tên field khác backend.
3. Sửa component trong `src/frontend/src/`, giữ API call trong `services/api.ts`/hook phù hợp.
4. Bảo đảm loading, empty, error, success; hiển thị thời gian, reason và nguồn dữ liệu.
5. Không render password, token, khóa hay raw payload không cần thiết.
6. Dùng keyboard, focus nhìn thấy được, input có label và status có text, không chỉ có màu.
7. Ghi kết quả review bằng issue/commit/screenshot đã xóa dữ liệu nhạy cảm. Không đánh dấu QA pass chỉ vì UI đã biên dịch.

## 4. MQTTX dùng ở đâu và giới hạn

MQTTX là **công cụ ngoài repo để smoke-test một broker có host/port xác định** [R29]. Demo CellGuard khởi tạo broker theo từng run trên cổng ngẫu nhiên của `127.0.0.1`, không công bố endpoint cố định. Vì vậy không thể mặc định mở MQTTX rồi nhập `localhost:1883` để test demo này. Chỉ dùng MQTTX nếu M3/M4 chủ động cấu hình broker lab có cổng cố định hoặc thêm cách quan sát được nhóm chấp thuận; dùng credential giả, không kết nối broker nhà máy.

Nếu có broker cố định được phép:

1. Chép host/port, MQTT version, TLS, username và client ID từ cấu hình lab đã scrub.
2. Kết nối subscriber vào đúng topic được cấp; ghi QoS, thời gian và kết quả.
3. Gửi một payload synthetic hợp lệ, sau đó một topic sai trong lab.
4. Đối chiếu nhận/gửi với broker decision log; PUBACK riêng không chứng minh subscriber nhận dữ liệu.
5. Ngắt profile, xóa credential test và lưu note evidence, không lưu bí mật vào repo.

## 5. Commands có trong repo

Chỉ chạy trong branch/lab phù hợp sau khi nhóm thống nhất thời điểm, vì E2E sẽ build/start ứng dụng:

```powershell
npm run typecheck
npm run format:check
npm test
npm run test:e2e
```

Định nghĩa script và biến môi trường ở `package.json`, `config/playwright.config.ts`, `.env.example`. Tài liệu này không tự chạy test; cần ghi người chạy, ngày, commit, output và lỗi vào QA log.

## 6. Chạy scenario và lưu bằng chứng

1. Mở dashboard tại `http://127.0.0.1:3000`, vào **Tổng quan**, chọn `AGV-01` và chạy `normal`. Ghi run ID, số quyết định và kết quả delivery.
2. Chạy lần lượt `wrong_topic`, `unknown`, `invalid`, `subscribe` và `burst`. Không đổi nhãn expected sau khi xem kết quả.
3. Vào **Cảnh báo → Xem bằng chứng**. Đối chiếu rule ID, observed, ngưỡng, cửa sổ thời gian, device ID, decision ID, timestamp, run ID, topic và delivery; ghi lại mismatch nếu có.
4. Xuất JSON qua giao diện hoặc endpoint đã có trong ứng dụng. PowerShell:

```powershell
New-Item -ItemType Directory -Force .\qa-evidence | Out-Null
Invoke-WebRequest -Uri 'http://127.0.0.1:3000/api/lab?view=export' -OutFile '.\qa-evidence\cellguard-lab.json'
```

5. Lưu commit, OS, Node, browser, cấu hình, người chạy và lỗi vào QA run record. Chỉ đưa JSON/screenshot đã rà soát vào hồ sơ; không đưa credential hoặc dữ liệu cá nhân lên Git.
