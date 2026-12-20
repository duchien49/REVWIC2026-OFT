# MQTTX, simulator hiện có và quy trình QA

## 1. Phân biệt công cụ

- **Simulator đang chạy trong demo:** `src/client/simulator.ts` dùng MQTT.js; `src/backend/src/infra/broker.ts` dựng Aedes tạm theo từng request ở loopback/cổng ngẫu nhiên. Đây là đường đi chính của demo.
- **MQTTX:** GUI client độc lập để thử một broker lab có endpoint được cấu hình rõ [R29]. Nó không tự kết nối được broker CellGuard hiện tại vì demo không mở listener ở cổng cố định.
- **Playwright:** automation trình duyệt theo `config/playwright.config.ts`; base URL `127.0.0.1:3105`, Chrome mặc định, trace retain-on-failure [R52].

Không đưa MQTTX vào sơ đồ chạy chính và không dùng Paho/Python làm hướng dẫn chạy code hiện hữu.

## 2. Dùng simulator trên dashboard

1. Khởi động app từ repo bằng `npm ci` và `npm run dev`.
2. Mở `http://127.0.0.1:3000`; chọn thiết bị và scenario.
3. Chạy `normal`, `wrong_topic`, `unknown`, `invalid`, `subscribe`, `burst`; nhãn kịch bản và ngưỡng nằm ở `config/lab.ts`/`src/backend/src/infra/broker.ts`.
4. Đối chiếu result, reason, topic, run ID, delivery observer và decision rows.
5. Với `burst`, kiểm tra count/window/threshold và alert evidence; evidence có thể gồm publish qua nhiều run nếu cùng cửa sổ thời gian. Không diễn giải alert rate là xác nhận tấn công.
6. Lưu export JSON cùng revision, cấu hình, trạng thái run và hạn chế. Nếu run lỗi, giữ record failed, không bỏ khỏi báo cáo.

## 3. MQTTX manual smoke test khi có endpoint riêng

Chỉ làm nếu nhóm dựng broker lab được phép với host/port xác định và credential test. Hướng dẫn MQTTX chính thức: [R29](../../../03_So_khao/02_References/Reference_Register.md#r29).

1. Xác nhận broker lab, transport, MQTT version, TLS, QoS và ACL trước khi mở client.
2. Tạo profile bằng client ID/credential synthetic; không tái dùng credential demo hoặc production.
3. Subscribe topic allow; publish một payload synthetic hợp lệ.
4. Thử publish vào topic cấm và subscription ngoài quyền; ghi broker response/log, không chỉ screenshot MQTTX.
5. Ghi thời gian UTC, version/config, QoS, expected/actual và cleanup. Xóa credential/profile sau khi test.

Không mở port ngẫu nhiên của app hoặc chuyển topic thật vào MQTTX. Với broker demo hiện có, dùng dashboard + observer + SQLite export làm evidence.

## 4. QA matrix bám code và phần còn thiếu

| Scenario | Hành động | Expected từ code/config | Bằng chứng cần lưu |
|---|---|---|---|
| `normal` | CONNECT hợp lệ, publish topic thiết bị được cấp | allow và observer nhận message | run ID, decision, delivery |
| `unknown` | identity ngoài registry | CONNECT deny | reason `unknown_device`, client outcome |
| `invalid` | credential sai | CONNECT deny | reason và run record |
| `wrong_topic` | publish sai topic | publish deny | broker decision, topic, client outcome |
| `subscribe` | subscribe scenario | policy path/decision theo broker code | subscription decision, grants |
| `burst` | gửi burst vượt cấu hình | alert khi observed vượt threshold | mốc cửa sổ, các publish allow, timestamp, threshold |
| revoked/quarantine | đổi status rồi chạy lại | lần CONNECT tiếp theo bị deny | audit trước/sau, version, decision |
| update publish policy | tắt quyền rồi publish | topic publish bị deny | audit, policy version, decision |
| API/broker outage | chưa có scenario UI chuyên biệt | fail-closed chưa được xác minh cho mọi lỗi | thiết kế test riêng trước khi claim |
| UI states | lỗi API, empty, nhiều dòng, bàn phím/responsive | không mất context/không lộ secret | issue, screenshot scrub, review result |

Expected outcome phải chốt trước khi chạy. Nếu code thực tế khác scenario matrix, cập nhật matrix và API/role docs trước khi kết luận.

## 5. Tái lập và QA handoff

Ghi tối thiểu: operator, ngày/giờ/timezone, git revision, Node/npm và package lock, OS, config, transport, scenario, run ID, repetitions, export JSON, expected/actual, screenshot/log đã scrub, issue ID. Export tự ghi runtime/platform/config/run state; CPU/RAM, điều kiện máy, operator và số lần lặp vẫn cần bổ sung thủ công nếu báo cáo hiệu năng.

Scripts có sẵn trong `package.json`: `npm run typecheck`, `npm run format:check`, `npm test`, `npm run test:e2e`. Review này chưa xác nhận kết quả chạy nào. Nguồn công cụ: [MQTTX R29](../../../03_So_khao/02_References/Reference_Register.md#r29), [Playwright R52](../../../03_So_khao/02_References/Reference_Register.md#r52), [MQTT.js R49](../../../03_So_khao/02_References/Reference_Register.md#r49).
