# Related-work và giải pháp hiện có

| Nguồn/giải pháp | Năng lực được mô tả | Loại bằng chứng | Hạn chế so sánh | Hàm ý cho CellGuard |
|---|---|---|---|---|
| NIST SP 800-207 [R02] | ZTA concepts, policy decision/enforcement roles | Hướng dẫn chuẩn | Framework, không phải implementation CellGuard | Map PE/PA/PEP và identity/resource |
| NISTIR 8259A [R04] | IoT device cybersecurity capability baseline | NIST publication | Capability baseline, không benchmark product | Dùng làm requirement guide, không scope hết |
| 3GPP TS 33.501 [R05] | 5G System security architecture/procedures | Telecom standard | Không định nghĩa CellGuard app policy | Vẽ ranh giới 5G Core |
| Yaker et al. 2026 [R13] | Bài liên quan về CoAP anomaly trong private 5G IIoT theo title/metadata | Academic publication metadata | Chưa đọc toàn văn; không tóm tắt kết quả | Đọc toàn văn trước novelty claim |
| Pegatron Hải Phòng [R42] | Cổng Make in Viet Nam/MIC tường thuật thử nghiệm private 5G cho nhà máy năm 2023 | Official portal/event report | Một case/sự kiện; không đo nhu cầu thị trường hay security outcome | Bối cảnh Việt Nam, không suy ra adoption/pain point |
| Toshiba Asia/TIPA [R12] | Viettel High Tech công bố private 5G và kết nối AGV tại Đồng Nai năm 2026 | Provider implementation report | Thông số do provider công bố; chưa kiểm định độc lập | Use case discovery; số đo không làm benchmark CellGuard |
| VietnamNet business report [R47] | Ý kiến về adoption, tự động hóa và integration barriers | Secondary journalism/expert commentary | Không phải sample khảo sát đại diện | Nêu counterevidence; hỏi người dùng về integration/ROI/transport |
| Ahmed et al. 2024 [R45]; Ragothaman et al. 2023 [R46]; ITU-T Y.4228 [R43] | 5G-IoT security survey, IoT access-control survey, IIoT manufacturing framework | Peer-reviewed surveys + normative recommendation | General theory; không đo thị trường Việt Nam hoặc CellGuard | Ground requirements; hạn chế contribution claim |
| Nozomi Guardian [R38] | Asset discovery, network visibility, baseline/anomaly | Vendor documentation | Self-reported, không benchmark độc lập | Asset visibility/anomaly không phải claim mới |
| Claroty CTD [R39] | Discovery/inventory, zones, exposure/threat detection | Vendor documentation | Self-reported, product scope lớn | CellGuard phải nêu prototype scope hẹp |
| Cisco Cyber Vision [R40] | OT visibility, asset behavior, rules/alerts | Vendor documentation | Có gắn với hệ sinh thái Cisco | Đánh giá broker/topic policy cụ thể |
| Forescout eyeInspect [R41] | Inventory, communication maps, OT visibility/plugins | Vendor documentation | Deployment/plugin-specific | Không so sánh efficacy/price khi thiếu data |
| Static MQTT ACL | Allow/deny cố định theo client/topic | Baseline kỹ thuật | Không có context/behavior layer trong baseline | Đối chứng thực nghiệm khả thi |
| CellGuard prototype in repo | Device identity + topic policy + explainable rate-rule alerts | Source-code inspection | Chưa có test execution result được xác nhận trong lần review; không phải product benchmark | Chỉ mô tả code hiện có; hiệu quả vẫn cần đánh giá |

## Câu novelty an toàn

“Repo hiện chứa prototype MQTT policy-enforcement gắn application device identity với topic policy và rate-rule alert; nhóm dự kiến đánh giá trên kịch bản synthetic/lab có đối chiếu static ACL.”

Trước khi dùng từ “mới”, “đầu tiên” hoặc so sánh algorithm, nhóm phải đọc toàn văn nghiên cứu phù hợp, rà related work và xác định chính xác contribution.
