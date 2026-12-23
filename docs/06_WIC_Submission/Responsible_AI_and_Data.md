# Tuyên bố đạo đức, dữ liệu, AI và sở hữu trí tuệ

## 1. Bản tuyên bố để nhóm hoàn thiện

> OFT Team sử dụng các nguồn đã trích dẫn trong danh mục tham khảo và dữ liệu mô phỏng cho mục đích minh họa. Nhóm cần xác nhận nguồn và giấy phép của thành phần bên thứ ba được sử dụng. Công cụ AI hỗ trợ những công việc được khai báo. Thành viên chịu trách nhiệm kiểm tra và giải thích phần việc của mình. Nhóm cần xác nhận nội dung và quyền sử dụng trước khi ký.

Đây là mẫu. Nhóm phải thay câu về AI, dữ liệu và thành phần bên thứ ba bằng sự thật trước khi ký/nộp. REV WIC yêu cầu tôn trọng IP/quyền dữ liệu, khai báo nguồn dữ liệu/thành phần bên thứ ba và cho phép dùng AI có khai báo, người dự thi cần giải thích được sản phẩm [R01](../02_Research/Reference_Register.md#r01).

## 2. Bảng data provenance

| Dataset/asset | Nguồn | Loại | Permission/license | Dùng ở đâu | Owner |
|---|---|---|---|---|---|
| MQTT telemetry | Nhóm tạo; người đóng góp cụ thể cần xác nhận | Synthetic | Không chứa thông tin thật; ghi schema/seed nếu có | Simulator/demo | Nhóm xác nhận |
| Interview notes nếu có | Participant | Primary/user evidence | Consent, scope of quote, retention | Problem validation | Hiền Đức |
| Public 5G case | Viettel High Tech | Public/vendor statement | Trích dẫn và paraphrase | Context, không đại diện thị trường | Hiền Đức |
| Frameworks/libraries | Next.js 16.5.3, React 19.3.1, MQTT.js 5.18.0, Aedes 2.1.0, Zod 4.6.7, Playwright 1.66.1, Node `node:sqlite` | Third-party software | Đối chiếu `package-lock.json`, upstream license/NOTICE và asset/icon licenses trước khi phân phối | Demo | Owner từng module |
| Vendor product descriptions | Nozomi/Claroty/Cisco/Forescout | Vendor docs | Dẫn nguồn, không sao chép ảnh/tài liệu nguyên trang | Related work | Hiền Đức |

## 3. AI use log

Phiên rà soát hồ sơ trước có Codex hỗ trợ đối chiếu nội dung, chỉnh câu chữ giao diện, soạn bản WIC-02 dự thảo và kịch bản trình bày. Phiên rà soát tài liệu này có Codex hỗ trợ đồng bộ tài liệu và kiểm tra liên kết. Nhóm cần xác nhận phần sử dụng thực tế và cách từng thành viên kiểm tra trước khi ký.

Theo thông tin nhóm cung cấp, Lê Hiền Đức dùng Codex và Antigravity để hỗ trợ lập kế hoạch, theo dõi tiến độ, chỉnh tài liệu và mã giao diện, backend. Nguyễn Đình Minh Trọng dùng Codex, Antigravity và Claude Code để hỗ trợ lập trình mô phỏng, giao diện và backend. Cách kiểm tra [PENDING CONFIRMATION]. Nhóm cũng tham khảo cách làm trên YouTube, TikTok và Facebook. Cần bổ sung liên kết cụ thể nếu nội dung hoặc tài sản bên thứ ba được sử dụng.

| Tool/model | Ngày | Công việc | Phần được dùng | Cách thành viên kiểm tra |
|---|---|---|---|---|
| Kilo AI [PENDING CONFIRMATION] (đã được ghi trong [Demo Guide](../05_Project_Documentation/Demo_Guide.md)) | Ngày/chi tiết cần người dùng công cụ xác nhận | Hỗ trợ research/code/visuals/drafting theo khai báo hiện có | Cần liệt kê chính xác phần nào được dùng và contributor rà soát | Thành viên đối chiếu diff, chạy test, kiểm tra citation/license |
| Codex AI assistant (bản ghi 19/12) | 19/12/2026 | Rà soát repo/web sources; soạn Markdown; cập nhật code evidence window, run metadata/export, dashboard label; chỉnh tài liệu architecture/API/M4/proposal | Working-tree diff và các tài liệu mang snapshot 19/12 | Thành viên review thay đổi; citation trỏ nguồn; test chưa chạy trong phiên này; không có test result được tạo |

Không ghi “không dùng AI” nếu có sử dụng. Không đưa thông tin bí mật vào AI service. Kiểm tra citation bằng nguồn gốc, không dựa vào phần sinh tự động.

## 4. IP và demo safety

- Ghi attribution/license cho package, icons, diagrams, datasets, copied snippets.
- Không dùng customer logo/plant photo/network map nếu chưa được cho phép.
- Demo chỉ với synthetic identities và local/test broker.
- Không phát sóng/tự dùng thiết bị vô tuyến ngoài quy định; hỏi BTC/đơn vị quản lý lab nếu cần.
- Không công bố credentials, IP nội bộ, private keys, participant identity hoặc raw logs.
- Mọi hành động enforcement hướng tới OT thật cần quy trình chủ sở hữu/đơn vị vận hành; proposal này không yêu cầu điều đó.
