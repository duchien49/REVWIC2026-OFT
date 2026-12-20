# ⚠ Bản nháp lịch sử — đã được thay thế

**Không dùng nội dung phía dưới để nộp:** bản này được viết trước khi repository demo hiện tại được kiểm tra và còn nhắc Python/Paho/FastAPI/Vite hoặc broker chưa chốt. Dùng bản Markdown hiện hành tại [07_Ho_so_du_thi/01_Thuyet_minh_y_tuong_ban_nhap.md](../07_Ho_so_du_thi/01_Thuyet_minh_y_tuong_ban_nhap.md), đã cập nhật theo code Next.js/MQTT.js/Aedes và nguồn Việt Nam.

# CELLGUARD 5G — Bản thuyết minh ý tưởng dự thảo (archived)

**Team 04 · Phiên bản dự thảo 0.2 · 17/12/2026**  
**Trạng thái:** nội dung nền đã soạn; nhóm cần kiểm tra tên trường/thông tin thành viên trên cổng đăng ký và cập nhật evidence phỏng vấn nếu có. Đây là Markdown làm việc, cần đối chiếu mẫu BTC trước khi nộp.

## 1. Thông tin đề tài

**Tên:** CellGuard 5G — Quản lý định danh và quyền giao tiếp MQTT cho thiết bị IIoT kết nối 5G

**Giá trị đề xuất:** Một nguyên mẫu học thuật chạy trong lab để kiểm tra liệu identity riêng cho thiết bị, quyền MQTT theo topic và cảnh báo hành vi có giải thích có thể được thực thi/đánh giá trong một kịch bản IIoT kết nối qua 5G hay không.

**Nhóm:** Team 04  
**Thành viên:** Hiền Đức (trưởng nhóm, M1+M2); Nguyễn Trọng (M3 Backend/Data); Quốc Vinh (M4 Frontend/Simulator/QA).  
**Trường:** điền theo hồ sơ đăng ký chính thức.  
**Nhóm chủ đề đề xuất:** Sản xuất thông minh, khu công nghiệp (AGV/thiết bị tự hành); Hiền Đức cần xác nhận tên mục tương ứng trên portal.  
**Từ khóa:** 5G Private; IIoT; MQTT; Zero Trust; access control.

## 2. Vấn đề và người dùng

Nhà máy và hệ thống công nghiệp đang bổ sung kết nối không dây cho thiết bị, gateway và ứng dụng sản xuất. Tại Việt Nam, Viettel High Tech công bố đã triển khai mạng 5G Private tại nhà máy Toshiba Asia, với ứng dụng kết nối công nghiệp như AGV [R12]. Đây là bằng chứng bối cảnh cho thấy 5G riêng đang được ứng dụng; thông tin này không chứng minh các nhà máy đang gặp một khoảng trống bảo mật cụ thể.

**Giả thuyết vấn đề cần kiểm chứng:** người vận hành IT/OT hoặc system integrator có thể cần quản lý danh mục thiết bị, giới hạn thiết bị nào được publish/subscribe tới tài nguyên nào, và nhận biết khi một client đổi trạng thái hoặc sai lệch khỏi policy. Mức độ và mức độ ưu tiên của nhu cầu này cần được xác minh trực tiếp.

**Người dùng mục tiêu:** kỹ sư IT/OT security; kỹ sư mạng công nghiệp; system integrator/quản trị gateway hoặc broker. Người ra quyết định và yêu cầu safety cần được tìm hiểu qua discovery.

**Kịch bản sử dụng chính dự kiến:** telemetry không liên quan điều khiển an toàn từ một thiết bị/gateway AGV di động gửi về broker nội bộ khi di chuyển giữa các vùng nhà máy. CellGuard giới hạn device identity vào topic telemetry được cấp, từ chối topic ngoài zone và cảnh báo rate deviation. Viettel High Tech nêu AGV trong ví dụ deployment tại Toshiba; đây chỉ là cơ sở chọn một kịch bản để hỏi người dùng, không xác nhận nhu cầu hay khả năng tích hợp [R12].

**Evidence hiện có:** (1) nguồn công khai về một deployment 5G Private tại nhà máy Việt Nam [R12]; (2) NIST/3GPP mô tả các năng lực/quy trình bảo mật ở các lớp thiết bị và 5G System [R02, R04, R05]; (3) các nhà cung cấp đã công bố sản phẩm OT/IoT visibility và anomaly detection [R38–R41]. Những nguồn này xác lập bối cảnh và prior art, chưa xác nhận pain point người dùng. Nhóm sẽ bổ sung trao đổi định tính nếu tiếp cận được; nếu chưa, hồ sơ sẽ ghi rõ giới hạn và dùng dữ liệu mô phỏng được gắn nhãn.

## 3. Khoảng trống hiện tại và đóng góp

Nền tảng thương mại như Nozomi Guardian, Claroty CTD, Cisco Cyber Vision và Forescout eyeInspect đã công bố năng lực inventory/visibility/behavior alert ở môi trường OT/IoT [R38–R41]. CellGuard không tuyên bố thay thế các nền tảng này hoặc là giải pháp đầu tiên.

Đóng góp của đề tài là một prototype hẹp, có thể tái lập trong lab: (i) identity riêng cho từng thiết bị MQTT mô phỏng; (ii) least-privilege policy theo action/topic; (iii) broker/gateway enforcement trong môi trường kiểm soát; (iv) rule-based deviation alert có evidence; (v) so sánh với static ACL trên cùng bộ kịch bản. Tính mới khoa học cần được điều chỉnh sau khi đọc đầy đủ các nghiên cứu liên quan.

## 4. Giải pháp và kiến trúc

Thiết bị mô phỏng tạo telemetry MQTT; broker là Policy Enforcement Point (PEP); dịch vụ CellGuard tra device registry và policy để trả quyết định; event/decision/alert được ghi để kiểm tra; dashboard hiển thị trạng thái và lý do.

MVP chỉ xử lý telemetry/metadata read-only. Không gửi lệnh điều khiển AGV, PLC hoặc máy móc.

**Luồng chức năng:** onboarding device lab → authenticate client → publish/subscribe request → evaluate identity/status/action/topic → broker allow/deny → log decision → monitor rule deviation → alert có timestamp/evidence → người quản trị xem xét.

**Phạm vi MVP:** Python/Paho simulator; MQTT broker; API policy/registry; SQLite ban đầu; React dashboard tối giản; dataset synthetic có scenario labels. Broker cụ thể sẽ được chốt sau khi xác minh edition/version và kiểm tra fail-closed. Nếu dùng Mosquitto Dynamic Security, kiến trúc thể hiện policy synchronization; nếu dùng EMQX HTTP authz, phải kiểm tra authorization chain/cache/failure behavior [R17–R20].

CellGuard xử lý identity và quyền ở tầng ứng dụng/broker. Hệ thống không triển khai lại 5G AKA, không kiểm soát SIM/USIM hay 5G Core, không mặc định đọc subscriber context, không điều khiển PLC/SCADA [R02, R05, R06].

## 5. Vai trò của 5G và tính khả thi

REV WIC yêu cầu giải pháp giải thích nhu cầu kết nối, giá trị bổ sung 5G và đối chiếu phương án khác; không mặc định 5G luôn tối ưu [R01]. CellGuard là ứng dụng policy ở tầng MQTT, vì vậy logic identity/topic không phụ thuộc độc quyền vào 5G. **Lý do chọn để kiểm chứng** là kịch bản giả định có thiết bị di động giữa các vùng và khả năng một private network được quản trị tập trung; nhóm chưa có dữ liệu người dùng hoặc đo đạc để chứng minh nhà máy mục tiêu cần 5G thay cho Wi-Fi/Ethernet.

| Phương án | Vai trò có thể có trong kịch bản | Điều cần kiểm chứng; không giả định trước |
|---|---|---|
| Ethernet | Baseline có dây cho thiết bị/gateway cố định; phù hợp kiểm tra app policy trong lab | Không đáp ứng luồng di chuyển không dây nếu thiết bị thực sự cần mobility |
| Wi-Fi | Đối chứng không dây sẵn có trong nhiều môi trường; có thể đủ nếu coverage, roaming, tải và yêu cầu vận hành phù hợp | Đo/thu thập yêu cầu về vùng phủ, roaming, nhiễu, quản trị và chi phí trong bối cảnh cụ thể |
| 5G riêng | Ứng viên khi người dùng xác nhận cần vùng phủ/mobility/quản trị kết nối công nghiệp; phù hợp chủ đề cuộc thi | Xác minh khả năng triển khai, thiết bị, cấu hình QoS/coverage, chi phí và integration với nhà cung cấp; không tuyên bố slicing/QoS/độ trễ được bảo đảm nếu chưa cấu hình và đo |

Một prototype chạy trên IP/lab trước chỉ kiểm chứng logic MQTT/policy. Nếu dùng Open5GS/UERANSIM, gọi đúng là testbed mô phỏng và không suy ra kết quả radio thực tế [R34–R35]. Nếu chạy trên Ethernet/Wi-Fi, kết quả chỉ xác nhận logic ứng dụng trong cấu hình đó. Giá trị thực tế của 5G vẫn là giả thuyết cần discovery/đối chứng, không phải kết quả đã chứng minh.

**Kiểm chứng kỹ thuật:** bộ kịch bản gồm normal publish, unknown identity, revoked device, topic trái quyền, rate deviation và policy API outage. So sánh static ACL với CellGuard; đo policy correctness, precision/recall/FPR theo nhãn mô phỏng, decision/detection latency và overhead. Không đặt trước kết quả; công bố môi trường, số lần lặp và giới hạn.

## 6. Tác động, an toàn và bước tiếp theo

**Tác động kỳ vọng:** giúp nhóm nghiên cứu kiểm tra cách trình bày rõ quyền theo thiết bị và cung cấp alert có lý do trong một lab; tác động với đơn vị vận hành chưa được xác nhận. Đánh giá pilot sau này cần hỏi người dùng về khả năng hiểu alert, thời gian xem xét, false positives, chi phí vận hành và ảnh hưởng lên luồng hợp lệ.

**Hòa nhập và bền vững:** dashboard dùng nhãn tiếng Việt dễ hiểu, keyboard-accessible states và không chỉ dựa vào màu sắc; prototype ưu tiên phần mềm/mô phỏng để giảm nhu cầu phần cứng trong giai đoạn đầu. Đây là thiết kế dự kiến, sẽ kiểm tra qua feedback và ghi chi phí/tài nguyên.

**Đạo đức/an toàn:** dùng dữ liệu synthetic/public được phép; không thu thông tin mạng/thuê bao/doanh nghiệp nếu không có chấp thuận; không thử trên mạng production hoặc điều khiển OT; phản ứng chỉ trong lab; alert là dấu hiệu cần xem xét, không tự động gán nhãn tấn công. Khai báo công cụ AI/nguồn bên thứ ba theo mẫu BTC và giải thích được sản phẩm [R01].

**30–90 ngày:** xác minh yêu cầu và threat model; triển khai registry/policy/broker; hoàn thiện simulator/dashboard; so sánh baseline; báo cáo metrics/limitations; chuẩn bị demo và phản biện. Chi tiết owner trong [kế hoạch nước rút và roadmap](../00_Tong_quan/01_Ke_hoach_va_dau_ra.md).

## Tài liệu tham khảo chính

[R01] REV WIC 2026; [R02] NIST SP 800-207; [R04] NISTIR 8259A; [R05] 3GPP TS 33.501; [R12] Viettel High Tech 5G Private/Toshiba; [R17–R20] broker docs; [R38–R41] vendor product docs. Thông tin đầy đủ và link tại [Reference Register](02_References/Reference_Register.md).

> **Điểm cần nhóm xác nhận trước khi nộp:** tên trường và nhóm chủ đề theo form; evidence phỏng vấn nếu đã có; quyết định broker; người được phỏng vấn có cho phép dùng quote hay không; version cuối của các nguồn.
