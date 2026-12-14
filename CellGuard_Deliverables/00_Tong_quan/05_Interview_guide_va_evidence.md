# 05 — Hướng dẫn phỏng vấn, consent và evidence log

## Mục tiêu
Xác minh workflow, user, vấn đề và giới hạn trước khi chốt feature. Đây là phỏng vấn khám phá định tính, không phải khảo sát đại diện.

## Mở đầu mẫu
> Nhóm sinh viên đang tìm hiểu quản lý danh tính thiết bị IoT/OT và quyền giao tiếp cho một prototype học thuật. Buổi trao đổi khoảng 20 phút. Xin vui lòng không chia sẻ mật khẩu, khóa, IP nội bộ, subscriber data, cấu hình mạng hay thông tin không được phép tiết lộ. Nhóm ghi chú ẩn danh; ghi âm/quote chỉ khi có đồng ý riêng. Anh/chị có thể bỏ qua câu hỏi hoặc dừng bất cứ lúc nào.

Mẫu này không thay quy trình đạo đức/consent của trường hoặc tư vấn giảng viên.

## Câu hỏi bán cấu trúc
1. Anh/chị phụ trách công việc nào liên quan thiết bị IoT/OT hoặc mạng công nghiệp?
2. Thiết bị được đăng ký/onboard/offboard thế nào; ai cập nhật inventory?
3. Có thể kể lần gần đây cần xác định thiết bị nào đang kết nối?
4. Quyền giữa thiết bị và broker/service được quản lý ở đâu, theo device/role/network/topic?
5. Làm sao phát hiện thiết bị hợp lệ nhưng hành vi thay đổi?
6. Alert nào gây nhiều nhiễu/khó điều tra?
7. Ai được quyền revoke/block; cần phê duyệt safety nào?
8. Nếu có 5G/private 5G, use case nào cần mobility/coverage/QoS?
9. Dữ liệu nào được phép chia sẻ; điều gì tuyệt đối không thu?
10. Prototype chỉ mô phỏng/lab cần điều kiện nào?

Hỏi ví dụ và quy trình hiện tại; không dẫn dắt bằng cách giới thiệu CellGuard như giải pháp đã hoàn thiện.

## Evidence log
| Field | Nội dung |
|---|---|
| Participant code | U01, U02… |
| Vai trò chung | Không ghi tên công ty nếu chưa được phép |
| Ngày/hình thức | Ngày, online/trực tiếp |
| Consent | Notes / quote / recording, ghi đúng lựa chọn |
| Theme | Inventory, identity, policy, alert, response, 5G, safety |
| Observation | Paraphrase trung thực |
| Quote | Chỉ khi được phép |
| Counter-evidence | Điều trái giả thuyết |
| Confidence | Mức và lý do |
| Proposal implication | Claim được củng cố/chưa đủ |
| Data handling | Nơi lưu, quyền truy cập, thời hạn xóa |

## Quy tắc
- Notes/recordings lưu riêng tư, không commit transcript/ghi âm vào repo công khai.
- Dùng participant code; mapping riêng nếu cần và được cho phép.
- Nếu vô tình nhận bí mật vận hành, không tái sử dụng; xử lý/xóa phù hợp.
- Tách quote nguyên văn khỏi paraphrase; xin phép quote công khai.
- Không biến số người phỏng vấn thành tỷ lệ toàn ngành.
- Với impact/inclusion/sustainability: ghi nhóm hưởng lợi, rủi ro false positive, accessibility, chi phí/tài nguyên, điều kiện để pilot và người phê duyệt.