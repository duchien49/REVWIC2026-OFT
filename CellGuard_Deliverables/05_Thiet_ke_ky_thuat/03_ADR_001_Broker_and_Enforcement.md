# ADR-001 (lưu trữ) — Phương án chọn broker trước khi demo được xác nhận

> Tài liệu dưới đây là quyết định dự kiến ngày 17/12, **đã bị thay thế bởi code demo hiện tại**. Repo đang dùng Aedes 2.1.0 làm broker tạm thời in-process, TypeScript hooks enforce policy, không dùng FastAPI/EMQX/Mosquitto. Xem [kiến trúc hiện hành](../00_Tong_quan/02_Kien_truc_hien_hanh.md) và [API hiện hành](06_API_Contract_Actual.md).

**Ngày:** 17/12/2026  
**Trạng thái:** Tạm quyết định cho proposal; broker/runtime chưa được xác nhận trong workspace.

## Bối cảnh

CellGuard cần broker thực thi publish/subscribe allow/deny theo device identity/topic. EMQX HTTP authz có tài liệu Enterprise; feature/license phụ thuộc edition/version [R17–R19]. Mosquitto Dynamic Security quản lý role/ACL runtime nhưng kiến trúc là policy sync vào broker, không phải FastAPI quyết định mỗi request [R20].

## Quyết định đề xuất

- Giữ broker adapter tách khỏi policy model.
- Proposal mô tả broker là PEP, FastAPI là policy service; không claim đã tích hợp.
- Vòng phát triển chạy spike: thử EMQX HTTP authz đúng edition/license; nếu không khả dụng, thử Mosquitto Dynamic Security và policy sync.
- Chọn runtime chỉ sau khi có allow/deny/no-match/backend failure/revoke/session evidence.
- Thời hạn quyết định nội bộ: 19/12/2026.

## So sánh

| Option | Enforcement | Ưu điểm | Việc phải xác minh |
|---|---|---|---|
| EMQX HTTP authz | Broker gọi policy service trên publish/subscribe | Online PE→PEP | Enterprise feature/license; failure behavior; chain/cache/session; deny action |
| Mosquitto Dynamic Security | Broker kiểm tra roles/ACL đã cập nhật | Nhẹ; runtime client/group/role/ACL | Policy sync consistency; audit per decision |
| Static ACL baseline | Broker đọc ACL cục bộ | Dễ tái lập đối chứng | Không chứng minh dynamic policy |

## EMQX safety configuration gate

HTTP authorizer hiện được mô tả với HTTP 200 + JSON result allow/deny/ignore; 204 được xem là allow; status khác 200/204 được xem là ignore [R17]. Authorization chain có các thiết lập no-match và backend failure. Docs hiện hành nêu từ version 6.3.3, ignore_backend_failures có behavior phụ thuộc profile; profile legacy có thể tiếp tục authorizer sau, hardened deny; trước các phiên bản này behavior/default khác [R18]. No-match default cũng thay đổi từ EMQX 6.0. Không dựa vào default.

Trước khi chạy, phải xác minh:
- no_match được đặt deny;
- backend failure được cấu hình rõ thành deny cho lab;
- không còn authorizer/ACL kế tiếp allow-all;
- deny_action được hiểu: default ignore có thể làm request bị drop im lặng; disconnect là hành vi khác;
- cache TTL và subscription/session đang tồn tại sau revoke;
- test bằng MQTT client và broker logs, không chỉ kiểm tra HTTP endpoint.

Policy update có thể không revoke subscription đã được thiết lập; persistent session cũng có thể khôi phục subscription. Việc revoke cần xử lý session phù hợp với version/broker [R18].

## Hệ quả

Proposal giữ broker-neutral adapter. Kết quả chỉ áp dụng version/edition/config đã ghi. Nếu chọn Mosquitto, diagram/API narrative chuyển thành policy synchronization.
