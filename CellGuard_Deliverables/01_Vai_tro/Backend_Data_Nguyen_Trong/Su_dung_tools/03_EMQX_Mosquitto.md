# Công cụ M3 — EMQX, Mosquitto và MQTTX

## Chốt broker bằng spike
Ghi broker, version, edition và license trước khi viết adapter. EMQX HTTP authn/authz được tài liệu Enterprise mô tả; xác minh đúng deployment nhóm dùng [R16–R19]. Nếu feature/license hoặc thời gian không phù hợp, chọn Mosquitto Dynamic Security và sửa sơ đồ thành policy sync [R20].

## EMQX authn và authz
1. Chạy broker trong lab, giới hạn port ra localhost.
2. Cấu hình client authentication. Authn kiểm tra kết nối.
3. Cấu hình HTTP authorization riêng. Nó quyết định action/topic khi publish/subscribe.
4. Ánh xạ request fields theo docs đúng version.
5. Backend trả response đúng broker contract; giữ reason nội bộ.
6. Đặt terminal deny cuối chain; tìm ACL mặc định allow-all/no-match/cache.
7. Test allowed, denied, subscribe trái phép, unknown, revoked, API 500/timeout/down.
8. Lưu broker log và decision id.

EMQX authz result có allow/deny/ignore. Non-200/204 có thể ignore và chuyển tiếp; fail-closed cần kiểm tra chain thật [R17–R18].

## Mosquitto Dynamic Security
Quản lý clients/groups/roles/ACL trong plugin runtime, không hỏi FastAPI mỗi request. Thử tạo client/role, cấp ACL tối thiểu, publish/subscribe, revoke hoặc disable client theo docs của version đang cài [R20]. Chỉ thao tác trên test broker.

## MQTTX thủ công
Tạo connection host/port/client ID/credential lab. Thử subscriber topic cho phép, publisher message, sau đó topic bị cấm. Lưu screenshot cùng broker/backend logs. MQTTX quickstart [R29].

## Checklist
- [ ] Version/edition/license ghi lại.
- [ ] Authn/authz tách riêng.
- [ ] Publish và subscribe được enforce.
- [ ] No-match, timeout, 500, backend down deny.
- [ ] Cache/revoke delay rõ.
- [ ] Không có allow-all authorizer sau HTTP.
- [ ] Architecture khớp implementation.
Nguồn: [EMQX authn](../../../02_References/Reference_Register.md#r16), [authz](../../../02_References/Reference_Register.md#r17), [chain](../../../02_References/Reference_Register.md#r18), [Mosquitto](../../../02_References/Reference_Register.md#r20), [MQTTX](../../../02_References/Reference_Register.md#r29).