# Tuyên bố đạo đức, dữ liệu, AI và sở hữu trí tuệ

## 1. Bản tuyên bố để nhóm hoàn thiện

> Team 04 sử dụng các nguồn đã trích dẫn trong danh mục tham khảo và dữ liệu mô phỏng do nhóm tạo cho mục đích minh họa/kiểm chứng. Nhóm không đưa dữ liệu vận hành, thông tin thuê bao, bí mật mạng hoặc dữ liệu cá nhân vào prototype nếu chưa có sự cho phép phù hợp. Mọi thành phần mã, thư viện, hình ảnh và dữ liệu bên thứ ba sẽ được ghi nguồn/license. Công cụ AI (nếu sử dụng) chỉ hỗ trợ các công việc được khai báo; thành viên chịu trách nhiệm kiểm tra nội dung, hiểu và giải thích thiết kế/mã nguồn, sửa mọi lỗi phát hiện. Prototype không tương tác với mạng production, PLC/SCADA hoặc thiết bị vô tuyến ngoài phạm vi được phép.

Đây là mẫu. Nhóm phải thay câu về AI, dữ liệu và thành phần bên thứ ba bằng sự thật trước khi ký/nộp. REV WIC yêu cầu tôn trọng IP/quyền dữ liệu, khai báo nguồn dữ liệu/thành phần bên thứ ba và cho phép dùng AI có khai báo, người dự thi cần giải thích được sản phẩm [R01].

## 2. Bảng data provenance

| Dataset/asset | Nguồn | Loại | Permission/license | Dùng ở đâu | Owner |
|---|---|---|---|---|---|
| MQTT telemetry | Nhóm tạo | Synthetic | Không chứa thông tin thật; ghi schema/seed | Simulator/demo | Quốc Vinh |
| Interview notes nếu có | Participant | Primary/user evidence | Consent, scope of quote, retention | Problem validation | Hiền Đức |
| Public 5G case | Viettel High Tech | Public/vendor statement | Trích dẫn và paraphrase | Context, không đại diện thị trường | Hiền Đức |
| Frameworks/libraries | Python/FastAPI/Paho/React... | Third-party software | Ghi version và license trong repo | Prototype | Owner từng module |
| Vendor product descriptions | Nozomi/Claroty/Cisco/Forescout | Vendor docs | Dẫn nguồn, không sao chép ảnh/tài liệu nguyên trang | Related work | Hiền Đức |

## 3. AI use log

| Tool/model | Ngày | Công việc | Phần được dùng | Cách thành viên kiểm tra |
|---|---|---|---|---|
| Điền sau |  |  |  |  |

Không ghi “không dùng AI” nếu có sử dụng. Không đưa thông tin bí mật vào AI service. Kiểm tra citation bằng nguồn gốc, không dựa vào phần sinh tự động.

## 4. IP và demo safety

- Ghi attribution/license cho package, icons, diagrams, datasets, copied snippets.
- Không dùng customer logo/plant photo/network map nếu chưa được cho phép.
- Demo chỉ với synthetic identities và local/test broker.
- Không phát sóng/tự dùng thiết bị vô tuyến ngoài quy định; hỏi BTC/đơn vị quản lý lab nếu cần.
- Không công bố credentials, IP nội bộ, private keys, participant identity hoặc raw logs.
- Mọi hành động enforcement hướng tới OT thật cần quy trình chủ sở hữu/đơn vị vận hành; proposal này không yêu cầu điều đó.