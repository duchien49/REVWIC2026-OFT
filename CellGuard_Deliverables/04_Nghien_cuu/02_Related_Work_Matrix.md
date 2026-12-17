# Related-work và giải pháp hiện có

| Nguồn/giải pháp | Năng lực được mô tả | Loại bằng chứng | Hạn chế so sánh | Hàm ý cho CellGuard |
|---|---|---|---|---|
| NIST SP 800-207 [R02] | ZTA concepts, policy decision/enforcement roles | Hướng dẫn chuẩn | Framework, không phải implementation CellGuard | Map PE/PA/PEP và identity/resource |
| NISTIR 8259A [R04] | IoT device cybersecurity capability baseline | NIST publication | Capability baseline, không benchmark product | Dùng làm requirement guide, không scope hết |
| 3GPP TS 33.501 [R05] | 5G System security architecture/procedures | Telecom standard | Không định nghĩa CellGuard app policy | Vẽ ranh giới 5G Core |
| Yaker et al. 2026 [R13] | Bài liên quan về CoAP anomaly trong private 5G IIoT theo title/metadata | Academic publication metadata | Chưa đọc toàn văn; không tóm tắt kết quả | Đọc toàn văn trước novelty claim |
| Nozomi Guardian [R38] | Asset discovery, network visibility, baseline/anomaly | Vendor documentation | Self-reported, không benchmark độc lập | Asset visibility/anomaly không phải claim mới |
| Claroty CTD [R39] | Discovery/inventory, zones, exposure/threat detection | Vendor documentation | Self-reported, product scope lớn | CellGuard phải nêu prototype scope hẹp |
| Cisco Cyber Vision [R40] | OT visibility, asset behavior, rules/alerts | Vendor documentation | Có gắn với hệ sinh thái Cisco | Đánh giá broker/topic policy cụ thể |
| Forescout eyeInspect [R41] | Inventory, communication maps, OT visibility/plugins | Vendor documentation | Deployment/plugin-specific | Không so sánh efficacy/price khi thiếu data |
| Static MQTT ACL | Allow/deny cố định theo client/topic | Baseline kỹ thuật | Không có context/behavior layer trong baseline | Đối chứng thực nghiệm khả thi |
| CellGuard proposal | Device identity + topic policy + explainable rule alerts | Thiết kế cần kiểm chứng | Chưa có test result trong workspace | Không claim vượt design |

## Câu novelty an toàn

“CellGuard đề xuất và sẽ đánh giá một prototype MQTT policy-enforcement có gắn device identity và rule-based behavior alerts trên bộ kịch bản synthetic/lab, đối chiếu với static ACL.”

Trước khi dùng từ “mới”, “đầu tiên” hoặc so sánh algorithm, nhóm phải đọc toàn văn nghiên cứu phù hợp, rà related work và xác định chính xác contribution.