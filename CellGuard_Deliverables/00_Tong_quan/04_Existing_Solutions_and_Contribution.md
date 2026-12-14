# 04 — Giải pháp hiện có, khoảng trống và định vị đóng góp

Nguồn sản phẩm dưới đây do nhà cung cấp công bố; không phải benchmark độc lập [R38–R41].

| Nền tảng | Tài liệu mô tả | Hàm ý cho CellGuard |
|---|---|---|
| Nozomi Guardian | Inventory/discovery, network visibility, baseline/anomaly [R38] | Asset discovery và anomaly monitoring đã có ở sản phẩm thương mại |
| Claroty CTD | Discovery/inventory, virtual zones, exposure/threat detection [R39] | Không tuyên bố mới chỉ vì inventory + anomaly |
| Cisco Cyber Vision | OT visibility, asset behaviors, custom rules/alerts [R40] | Alert phải được đặt trong bối cảnh monitoring/segmentation |
| Forescout eyeInspect | Asset inventory, communication map, OT visibility/plugins [R41] | Nêu đúng phạm vi prototype và điều kiện tích hợp |

Bảng chỉ tóm tắt feature claims công khai. Không so giá/hiệu năng/coverage/false positives khi chưa có dữ liệu tương đương và nguồn độc lập.

## Định vị nghiên cứu
CellGuard là prototype hẹp trong lab, không cạnh tranh về quy mô với nền tảng OT thương mại. Đóng góp có thể kiểm tra:
1. Identity riêng cho từng thiết bị MQTT mô phỏng.
2. Least-privilege topic policy.
3. Broker-enforced decision.
4. Rule-based deviation alert có evidence.
5. Static ACL baseline.
6. Correctness, latency, false positives, overhead trong test set công bố.

Đây là giả thuyết proposal; đổi nếu user discovery chỉ ra vấn đề khác.

## Cách viết claim
| Tránh | Dùng thay |
|---|---|
| Chưa có hệ thống giám sát IoT/OT | Vendor đã công bố inventory/anomaly; CellGuard đánh giá pipeline MQTT hẹp trong lab |
| CellGuard đầu tiên kết hợp Zero Trust và 5G | Nhóm kiểm tra broker policy trong use case 5G-connected IIoT; tính mới cần đối chiếu nghiên cứu |
| AI phát hiện tấn công | Rule tạo alert cho scenario có nhãn; không suy luận attack ngoài đời |
| Tốt hơn sản phẩm thương mại | So sánh với static ACL trong test set; không benchmark sản phẩm |

## Trước khi chốt proposal
- Chọn user/task từ evidence, không chọn feature trước.
- Ghi baseline là static ACL, không phải đối thủ thương mại.
- Dùng cách dẫn “nhà cung cấp mô tả” cho product docs.
- Đọc toàn văn bài liên quan trước khi kết luận academic gap [R13].
- Tách contribution, feature, impact và feasibility.