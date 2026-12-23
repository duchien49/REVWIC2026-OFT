# Kiểm duyệt luồng kết nối MQTT và lý do từ chối

**Ngày rà soát:** 23/12/2026  
**Phạm vi:** mã nguồn CellGuard lab trong repository; broker tổng hợp chỉ bind `127.0.0.1`  
**Mục đích:** kiểm chứng phòng thủ trên dữ liệu giả lập; không phải kiểm thử xâm nhập mạng nhà máy.

## 1. Kết luận

Demo **không có người duyệt thủ công từng yêu cầu CONNECT**. Broker tự quyết định bằng các hook của Aedes. Trước thay đổi trong lần rà soát này, kịch bản sai mật khẩu và username không khớp có thể bị broker từ chối trong `authenticate` nhưng không tạo `Decision`, nên giao diện không nêu lý do cụ thể. Từ chối vẫn xảy ra, nhưng thiếu bằng chứng hiển thị.

Mã hiện tại ghi quyết định CONNECT cho credential sai, username không khớp, thiết bị không đăng ký trong kịch bản mô phỏng, thiết bị cách ly/thu hồi và CONNECT vi phạm điều kiện giao thức. Giao diện hiển thị mã, nội dung giải thích, kết quả policy và MQTT ACK. Publish/subscribe là các quyết định riêng sau khi kết nối.

## 2. Luồng xét quyền hiện tại

```mermaid
sequenceDiagram
    participant C as MQTT.js simulator
    participant B as Aedes broker loopback
    participant P as Policy hooks
    participant D as Decision log
    C->>B: TCP tới listener tạm 127.0.0.1
    C->>B: CONNECT MQTT 5
    B->>P: preConnect: protocol 5, clean=true, không Will
    alt Không đạt điều kiện giao thức
        P->>P: Đánh dấu CONNECT không hợp lệ
    end
    B->>P: authenticate: Client ID, username, credential
    alt Protocol hoặc identity/policy không hợp lệ
        P->>D: deny / reason cụ thể
        B-->>C: CONNACK từ chối, không cấp phiên
    else CONNECT được phép
        P->>D: allow / authenticated
        B-->>C: CONNACK thành công
        C->>B: PUBLISH hoặc SUBSCRIBE
        B->>P: authorize theo topic và quyền
        P->>D: quyết định action riêng
    end
```

| Cổng | Mã nguồn | Điều kiện trong demo | Kết quả hiển thị |
|---|---|---|---|
| Giao thức CONNECT | `src/backend/src/infra/broker.ts` · `preConnect` + `authenticate` | MQTT 5, clean session, không Will | `protocol_rejected` nếu không đạt; deny qua auth hook để có CONNACK tương quan |
| Xác thực/định danh | `broker.ts` · `authenticate` | username trùng Client ID; credential ngẫu nhiên của run hợp lệ | `identity_mismatch`, `bad_credential` hoặc `authenticated` |
| Registry/trạng thái | `src/backend/src/services/policy.ts` · `evaluate` | Có trong registry và trạng thái `active` | `unknown_device`, `quarantined`, `revoked` hoặc `authenticated` |
| Quyền sau CONNECT | `broker.ts` · `authorizePublish` / `authorizeSubscribe` | Action và topic/filter phù hợp policy | `topic_allowed`, `topic_not_allowed`, `policy_disabled` |

MQTT v5 tách CONNECT khỏi quyền publish/subscribe; đặc tả khuyến nghị broker kiểm tra quyền dùng Client Identifier và giới hạn topic/topic filter sau CONNECT [1]. Aedes cho ứng dụng gắn callback xác thực và cấp quyền publish/subscribe [2].

## 3. Kịch bản kiểm tra trong giao diện

Chọn **Mô phỏng MQTT → Một thiết bị → Kịch bản**. Mỗi lượt là một broker cục bộ tạm và credential ngẫu nhiên; không gửi dữ liệu ra mạng sản xuất.

| Kịch bản | Hành vi giả lập | Lý do dự kiến | Bước xem kết quả |
|---|---|---|---|
| Gửi dữ liệu hợp lệ | CONNECT đúng; PUBLISH đúng topic | `authenticated`, sau đó `topic_allowed` | Mở chi tiết lượt; kiểm tra CONNACK, PUBACK và client quan sát nhận 1 tin |
| Sai thông tin xác thực | Client ID/username đúng, credential không khớp | `bad_credential` ở CONNECT | Xem mục Lý do và mã `bad_credential`; không có PUBLISH |
| Username khác Client ID | Credential đúng nhưng hai trường định danh khác nhau | `identity_mismatch` ở CONNECT | Xem giải thích; MQTT session không được cấp |
| CONNECT dùng sai phiên bản giao thức | Simulator dùng MQTT 3.1.1 trong khi broker chỉ chấp nhận MQTT 5 | `preConnect` đánh dấu; auth hook ghi `protocol_rejected` | Xem mã reason và CONNACK từ chối |
| Thiết bị chưa đăng ký | ID `UNREGISTERED` trong registry thử nghiệm | `unknown_device` ở CONNECT | Xem registry và reason trong chi tiết lượt |
| Topic PUBLISH sai | CONNECT đúng, publish sang topic không được cấp | `topic_not_allowed` ở PUBLISH | CONNECT được phép; PUBLISH bị từ chối; đối chiếu PUBACK và receipts |
| Subscribe ngoài quyền | Subscribe `plant/#` với client thiết bị | `topic_not_allowed` ở SUBSCRIBE | Đối chiếu SUBACK và reason |
| Cách ly/thu hồi | Đổi trạng thái thiết bị, sau đó chạy lại | `quarantined` hoặc `revoked` ở CONNECT | Đối chiếu trạng thái thiết bị với reason |

Phần “Không có bước duyệt thủ công” trong cửa sổ kết quả mô tả ba cổng. Với nhiều sự kiện, danh sách từng quyết định cũng hiển thị reason và phần giải thích. Reason code không chứa password hoặc credential.

Mã CONNACK `5` trong kịch bản MQTT 3.1.1 là “not authorized”; MQTT 5 dùng reason code `135` cho Not authorized. UI giữ mã wire thực tế và ghi rõ “mã trả về” cho MQTT < 5 để không diễn giải `5` thành thành công [1].

## 4. Rủi ro và giới hạn bảo mật

### 4.1 Đã khắc phục trong demo

- Lỗi xác thực của một client mô phỏng đã biết không còn bị lọc im lặng bằng so sánh với `job.password`; broker kiểm tra credential mô phỏng và ghi `bad_credential`.
- Username không khớp Client ID được ghi thành `identity_mismatch` thay vì chỉ trả false.
- CONNECT không đạt `preConnect` được ghi thành `protocol_rejected` nếu thuộc trial của run. Aedes đóng kết nối không có CONNACK khi hook trả false, nên demo đánh dấu vi phạm ở `preConnect` rồi từ chối trong `authenticate`; như vậy event có thể đối chiếu với MQTT CONNACK.
- UI nêu rõ không có duyệt thủ công và giải thích từng reason; có thêm kịch bản kiểm tra username mismatch và protocol mismatch.

### 4.2 Giới hạn còn lại

- Đây là nguyên mẫu loopback. Listener MQTT được bind `127.0.0.1`, tạo theo run rồi đóng; credential ngẫu nhiên theo run, không đại diện PKI, TLS, thiết bị vật lý hay SIM/USIM.
- API quản trị không có tài khoản người dùng; header `X-CellGuard: lab` là guard của lab, không phải xác thực danh tính. Không expose server, reverse proxy hoặc dùng dashboard này trong nhà máy.
- `preConnect` kiểm tra/đánh dấu điều kiện giao thức. Để có CONNACK và decision tương quan, trial vi phạm được từ chối trong auth hook; session vẫn không được cấp. Một client không thuộc trial không có hồ sơ quyết định gắn vào UI của run.
- Subscription đang hoạt động, revoke trong phiên, persistent session, cache, backend policy timeout/failure và fail-closed của broker production chưa được kiểm chứng ở đây.
- Reason hữu ích cho giám sát nhưng có thể tiết lộ chính sách cho người gọi nếu đưa nguyên văn ra ngoài. Production cần phân biệt thông tin audit nội bộ với phản hồi client, giới hạn rate, giám sát thử sai credential và quản lý khóa.

### 4.3 Hành động trước mọi triển khai thực

1. Thay credential demo bằng danh tính thiết bị được provision an toàn; ưu tiên chứng chỉ riêng thiết bị và TLS/mTLS, rotation, thu hồi và kho khóa phù hợp.
2. Xác thực/ủy quyền operator bằng tài khoản, role, MFA phù hợp; ghi actor thật và bảo vệ audit log.
3. Kiểm thử deny-by-default khi policy backend không khả dụng, revoke khi session đã tồn tại, reconnect và restart trên broker/version đích.
4. Giới hạn publish/subscribe theo device + action + topic; thử QoS, retain, payload/schema, replay, packet size, flood/rate và dữ liệu audit.
5. Thử nghiệm chỉ trong lab được cấp quyền với telemetry tổng hợp; không dùng thông tin cá nhân hoặc dữ liệu nhà máy thật.

OWASP IoT Security Verification Standard yêu cầu kiểm tra broker chỉ cho thiết bị được phép publish/subscribe và khuyến nghị xem xét chứng chỉ thay cho username/password [3]. Đây là tiêu chí tham khảo, không phải chứng nhận CellGuard.

## 5. Nguồn

1. OASIS, *MQTT Version 5.0*, §§3.1, 5.4.2 — [đặc tả chính thức](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html).
2. Aedes, *Aedes API documentation* — [callbacks `authenticate`, `authorizePublish`, `authorizeSubscribe`](https://github.com/moscajs/aedes/blob/main/docs/Aedes.md). Phiên bản trong lockfile của dự án: Aedes 2.1.0.
3. OWASP, *IoT Security Verification Standard — Communication Requirements*, controls 4.2.2–4.2.3 — [yêu cầu kiểm tra broker MQTT](https://owasp.github.io/IoT-Security-Verification-Standard-ISVS/en/V4-Communication_Requirements.html).

## 6. Tệp triển khai liên quan

- `src/backend/src/infra/broker.ts`
- `src/backend/src/services/policy.ts`
- `src/client/simulator.ts`
- `src/backend/src/dto/contracts.ts`
- `src/frontend/src/components/Dialogs.tsx`
- `src/frontend/src/entities/labels.ts`
- `src/backend/tests/integration/lab.test.ts`
- `src/backend/tests/integration/verification.test.ts`
- `src/backend/tests/e2e/dashboard.spec.ts`
