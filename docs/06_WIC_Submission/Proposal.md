# CellGuard 5G – Bảo mật thông tin giữa các thiết bị trong quy trình sản xuất ở khu công nghiệp

**Tên định danh:** CellGuard5G

**Đội:** OFT Team

**Cơ sở đào tạo:** Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh (UTH)  
**Lĩnh vực:** An ninh mạng và kỹ thuật dữ liệu cho IIoT trong bối cảnh 5G riêng  
**Thành viên:** Lê Hiền Đức — lập kế hoạch, theo dõi tiến độ, tài liệu và tổ chức dự án; Nguyễn Đình Minh Trọng — lập trình mô phỏng, giao diện và backend.

**Từ khóa:** an ninh mạng công nghiệp; kỹ thuật dữ liệu; 5G riêng; IIoT; MQTT.

**Nhóm chủ đề:** [PENDING CONFIRMATION]

**Giá trị đề xuất:** CellGuard giúp người vận hành lab xem lý do của quyết định MQTT và truy xuất các bản tin liên quan trong một kịch bản AGV mô phỏng.

## Tóm tắt

Các mạng riêng 5G đang được thử nghiệm và triển khai cho một số ứng dụng sản xuất tại Việt Nam, nhưng những trường hợp công bố đơn lẻ chưa chứng minh mức độ phổ biến hay nhu cầu đồng nhất của thị trường. Nghiên cứu đề xuất CellGuard, một prototype phục vụ đánh giá quyền truy cập MQTT theo danh tính ứng dụng của thiết bị và topic telemetry, đồng thời lưu bằng chứng cho cảnh báo tần suất dựa trên luật. Prototype chạy trong testbed tổng hợp trên loopback, không kết nối 5G Core, radio, SIM/AKA hay hệ thống công nghiệp thật. Nhóm đánh giá tính đúng của quyết định theo kịch bản gán nhãn, độ đầy đủ của bằng chứng cảnh báo và khả năng tái lập qua metadata của từng lượt chạy. Kết quả chỉ được suy rộng trong phạm vi cấu hình và kịch bản đã công bố.

## 1. Bối cảnh và vấn đề nghiên cứu

Việt Nam đã có các ví dụ công khai về mạng riêng 5G gắn với hoạt động sản xuất. Cổng Make in Viet Nam tường thuật thử nghiệm mạng 5G riêng tại nhà máy Pegatron ở Hải Phòng năm 2023 [2]. Năm 2026, Viettel High Tech công bố triển khai mạng 5G Private tại nhà máy Toshiba Asia Industrial Products ở Đồng Nai, trong đó có kết nối AGV qua thiết bị CPE [3]. Đây là bằng chứng về các trường hợp được tường thuật, không phải số liệu đại diện cho mức độ ứng dụng của toàn ngành. VietnamNet cũng ghi nhận các ý kiến về rào cản tự động hóa, tích hợp cloud/edge/OT và việc chứng minh lợi ích cho doanh nghiệp [4].

REV WIC 2026 yêu cầu ý tưởng nêu vấn đề, người dùng, kiến trúc, vai trò công nghệ 5G, tính khả thi và bằng chứng kiểm chứng; đề xuất này xác định rõ phạm vi prototype và tiêu chí đánh giá tương ứng [1].

Trong môi trường IIoT, nhiều loại thiết bị và ứng dụng cùng truy cập dịch vụ qua hạ tầng không đồng nhất. ITU-T Y.4228 nêu khung yêu cầu IIoT cho sản xuất thông minh, trong đó có quản lý truy cập, xác thực, ủy quyền và giới hạn quyền thiết bị [5]. Nghiên cứu về bảo mật 5G-IoT và kiểm soát truy cập IoT cho thấy yêu cầu cần được xét theo lớp hệ thống, loại thiết bị và ngữ cảnh ứng dụng [7], [8]. MQTT cung cấp mô hình publish/subscribe và cơ chế QoS giao nhận; QoS không tự định nghĩa quyền của từng thiết bị đối với từng topic [11].

CellGuard tập trung vào một bài toán hẹp có thể kiểm chứng: trong một testbed MQTT tổng hợp, danh tính ứng dụng của thiết bị có được gắn với quyền publish telemetry theo topic hay không, và khi chính sách tạo cảnh báo tần suất thì người vận hành có thể truy xuất sự kiện làm căn cứ hay không. Nhu cầu này hiện là giả thuyết nghiên cứu; nhóm chưa có dữ liệu phỏng vấn người vận hành để xác nhận đây là vấn đề phổ biến tại nhà máy Việt Nam.

## 2. Mục tiêu, câu hỏi và đóng góp

**Mục tiêu tổng quát** là thiết kế và đánh giá một prototype có thể thực thi quyền MQTT theo thiết bị/topic trong testbed tổng hợp và cung cấp dữ liệu truy vết cho việc rà soát quyết định.

**Câu hỏi nghiên cứu** gồm: (1) các quyết định cho phép/từ chối có khớp với nhãn kỳ vọng ở những kịch bản MQTT đã định nghĩa hay không; (2) bằng chứng của cảnh báo tần suất có thể truy ngược tới các publish được phép trong cửa sổ đo, kể cả khi cửa sổ đi qua nhiều lượt chạy, hay không; và (3) những yêu cầu nào cần được xác nhận trước khi đánh giá vai trò của kết nối 5G riêng so với Ethernet, Wi‑Fi hoặc 4G?

Đóng góp dự kiến gồm: mô hình hóa quyền publish theo danh tính thiết bị và topic theo nguyên tắc quyền tối thiểu [9]; tạo log quyết định có lý do, thời gian, phiên bản chính sách và mã lượt chạy; đối chiếu cảnh báo với sự kiện nguồn; và công bố ranh giới giữa kiểm soát ở lớp MQTT với bảo mật của hệ thống 5G. Nghiên cứu không tuyên bố phát hiện khoảng trống toàn ngành, tính mới tuyệt đối hoặc thay thế nền tảng an ninh OT.

## 3. Thiết kế hệ thống và phạm vi prototype

Prototype hiện có trong repository sử dụng Next.js 16.5.3 và React 19.3.1 cho dashboard/API, MQTT.js 5.18.0 cho client mô phỏng và observer, Aedes 2.1.0 làm broker trong tiến trình, Zod 4.6.7 kiểm tra dữ liệu đầu vào và SQLite `node:sqlite` lưu dữ liệu. Các phiên bản được đối chiếu với `package.json` và lockfile. Broker mở listener tạm trên loopback khi thực hiện lượt chạy; không cần broker ngoài.

```mermaid
flowchart LR
    U[Người vận hành lab] --> UI[Next.js và React]
    UI --> API[API và kiểm tra schema]
    API --> LAB[Scenario runner]
    LAB --> C[MQTT.js simulator]
    C --> B[Aedes broker trên loopback]
    B --> P[Identity, topic policy và rate rule]
    B --> O[MQTT.js delivery observer]
    P --> DB[(SQLite: device, decision, alert, audit, run)]
    O --> DB
    DB --> UI
```

Policy kiểm tra mã thiết bị, credential tổng hợp cấp trong từng run, trạng thái thiết bị, quyền publish và topic. Observer độc lập nhận telemetry để xác minh việc chuyển giao trong lab. Decision và alert được lưu cùng thông tin phục vụ truy vết; export JSON cung cấp cấu hình, runtime, trạng thái run và số lượng bản ghi. Baseline ACL hiện là phép tính đối chiếu trên cùng request, không phải một broker thứ hai. Dashboard metrics tổng hợp nhiều quyết định và có thể trộn scenario/run, do đó không được xem là kết quả so sánh có kiểm soát.

Prototype không triển khai SIM/AKA, 5G Core, radio, handover, network slicing, PLC, SCADA hoặc kết nối nhà máy. Danh tính được kiểm tra là credential tổng hợp ở lớp ứng dụng. Middleware local không phải đăng nhập quản trị; demo không có TLS và không được triển khai production.

## 4. Phương pháp đánh giá

Nghiên cứu dùng dữ liệu synthetic và nhãn kỳ vọng được khóa trước mỗi run. Các scenario hiện có gồm telemetry hợp lệ, sai topic, thiết bị chưa đăng ký, credential sai, subscribe và burst. Kiểm tra trạng thái thiết bị, quyền publish, xử lý lỗi và truy vết được thực hiện trong cùng testbed. Trước khi sử dụng bất kỳ kết quả nào, nhóm lưu commit, cấu hình, môi trường chạy, run ID, export JSON, lệnh kiểm tra, mã thoát và lỗi phát sinh.

Các thước đo gồm: (a) tỷ lệ quyết định đúng bằng số quyết định khớp nhãn chia cho tổng số quyết định; (b) false allow và false deny, báo cáo cả số lượng tuyệt đối; (c) với cảnh báo rate, số TP/FP/FN/TN, precision, recall, F1 và FPR theo nhãn synthetic; (d) độ đầy đủ truy vết, xác định bằng việc đối chiếu rule ID, ngưỡng, cửa sổ thời gian, observed count và danh sách decision tương ứng; (e) latency của hàm đánh giá policy, kèm median/p95 và cấu hình nếu số lần lặp đủ để báo cáo. Latency hiện đo thời gian hàm evaluate, không phải độ trễ end-to-end, MQTT delivery hay mạng 5G.

Cảnh báo rate phản ánh việc vượt ngưỡng do nhóm cấu hình, không chứng minh có tấn công. Các run lỗi phải được lưu riêng và không được loại khỏi báo cáo nếu ảnh hưởng cách diễn giải. Hiện repository có mã prototype và test suites; đề xuất này không báo cáo số liệu thực nghiệm vì chưa có execution record được xác nhận cho commit dùng để nộp.

## 5. Vai trò 5G, khả thi và tác động

5G riêng chỉ phù hợp với CellGuard nếu người dùng xác nhận các ràng buộc như tính di động của AGV, vùng phủ trong nhà xưởng, mật độ kết nối, QoS hoặc yêu cầu quản trị mạng mà hạ tầng hiện tại không đáp ứng. White paper 5G-ACIA mô tả các lựa chọn mạng phi công cộng cho bối cảnh công nghiệp [6]. Tuy nhiên, cùng workload cần được xem xét trên Ethernet/Wi‑Fi và 4G; không mặc định 5G là lựa chọn tối ưu. Thử nghiệm loopback hiện tại chỉ đánh giá logic ứng dụng và khả năng truy vết, không đo đặc tính vô tuyến hoặc hiệu năng của 5G. Kiểm soát MQTT của CellGuard cũng không thay thế cơ chế bảo mật 5G System theo 3GPP TS 33.501 [10].

Tác động dự kiến là hỗ trợ người vận hành lab quan sát quyết định và tìm lại bằng chứng. Khi có điều kiện nghiên cứu với người dùng, nhóm sẽ đo thời gian truy xuất sự kiện, tỷ lệ thao tác được ghi audit và khả năng giải thích lý do từ chối. Nhóm chỉ dùng dữ liệu synthetic/public hoặc dữ liệu được cho phép; không kết nối dây chuyền sản xuất, gửi lệnh điều khiển AGV/PLC, quét mạng thật hay phát sóng radio. Phỏng vấn, ảnh hoặc dữ liệu tổ chức chỉ được thu thập khi có sự đồng ý và được giảm định danh phù hợp. Cảnh báo do luật xác định; không dùng AI/ML để tự cô lập thiết bị.

**Kế hoạch đo tác động:** mời người vận hành lab thực hiện cùng một nhiệm vụ tìm bằng chứng, ghi thời gian hoàn thành, tỷ lệ tìm đúng và phản hồi về độ dễ hiểu. Kiểm tra thao tác bàn phím và khả năng phân biệt trạng thái qua nhãn chữ. Chi phí dự kiến cần thu thập gồm thiết bị kết nối, hạ tầng, tích hợp và nhân sự vận hành. Chưa có số liệu chi phí hoặc tác động thực tế để kết luận. NB-IoT có thể được cân nhắc cho cảm biến gửi thưa, cần xác minh yêu cầu di động và độ trễ trước khi áp dụng cho AGV.

## 6. Kế hoạch phát triển 30–90 ngày

| Giai đoạn | Công việc và đầu ra | Phụ trách |
|---|---|---|
| Ngày 1–14 | Xác nhận yêu cầu và người dùng; chốt kịch bản và tiêu chí đánh giá | Lê Hiền Đức và cả nhóm |
| Ngày 15–30 | Hoàn thiện phần triển khai, ghi kết quả và lỗi phát sinh | Nguyễn Đình Minh Trọng |
| Ngày 15–30 | Rà soát trình bày, khả năng tiếp cận và luồng bằng chứng | Cả nhóm |
| Ngày 31–60 | Tổng hợp kết quả theo kịch bản, lưu dữ liệu và số lần lặp | Cả nhóm |
| Ngày 61–90 | Nếu có đối tác và môi trường phù hợp, đánh giá kết nối và chi phí | Cả nhóm; Lê Hiền Đức tổng hợp |

## Tài liệu tham khảo

1. REV WIC. *Cuộc thi REV WIC 2026: chủ đề, thể lệ và hồ sơ vòng sơ loại*. Trang chính thức, truy cập 19/12/2026. [https://revwic.vn/](https://revwic.vn/)
2. Make in Viet Nam, Bộ Thông tin và Truyền thông. “Đối tác Apple dùng mạng riêng 5G tại Việt Nam.” 20/07/2023. [https://makeinvietnam.mic.gov.vn/baiviet/Doi-tac-Apple-dung-mang-rieng-5G-tai-Viet-Nam-BW7Tdoq9Ke](https://makeinvietnam.mic.gov.vn/baiviet/Doi-tac-Apple-dung-mang-rieng-5G-tai-Viet-Nam-BW7Tdoq9Ke)
3. Viettel High Tech. “Viettel High Tech triển khai thành công mạng 5G Private tại nhà máy Toshiba.” 02/10/2026. [https://viettelhightech.com.vn/viettel-high-tech-trien-khai-thanh-cong-mang-5g-private-tai-nha-may-toshiba](https://viettelhightech.com.vn/viettel-high-tech-trien-khai-thanh-cong-mang-5g-private-tai-nha-may-toshiba)
4. VietnamNet. “5G for business: Vietnam’s next digital frontier.” [https://vietnamnet.vn/en/5g-for-business-vietnam-s-next-digital-frontier-2479225.html](https://vietnamnet.vn/en/5g-for-business-vietnam-s-next-digital-frontier-2479225.html)
5. ITU-T. *Recommendation Y.4228 (08/2024): Requirements and framework of industrial IoT infrastructure for smart manufacturing*. 2024. [https://www.itu.int/rec/T-REC-Y.4228-202408-I](https://www.itu.int/rec/T-REC-Y.4228-202408-I)
6. 5G-ACIA. *Non-public Networks for Industrial Scenarios*. [https://5g-acia.org/whitepapers/npns-for-industrial-scenarios/](https://5g-acia.org/whitepapers/npns-for-industrial-scenarios/)
7. Ahmed, S. F., et al. “Toward a Secure 5G-Enabled Internet of Things: A Survey on Requirements, Privacy, Security, Challenges, and Opportunities.” *IEEE Access*, vol. 12, 2024, pp. 13125–13145. [https://doi.org/10.1109/ACCESS.2024.3352508](https://doi.org/10.1109/ACCESS.2024.3352508)
8. Ragothaman, K., Y. Wang, B. Rimal, and M. Lawrence. “Access Control for IoT: A Survey of Existing Research, Dynamic Policies and Future Directions.” *Sensors*, vol. 23, no. 4, 2023, article 1805. [https://doi.org/10.3390/s23041805](https://doi.org/10.3390/s23041805)
9. Rose, S., et al. *Zero Trust Architecture*. NIST SP 800-207, 2020. [https://csrc.nist.gov/pubs/sp/800/207/final](https://csrc.nist.gov/pubs/sp/800/207/final)
10. 3GPP. *TS 33.501: Security architecture and procedures for 5G System*. [https://portal.3gpp.org/desktopmodules/Specifications/SpecificationDetails.aspx?specificationId=3169](https://portal.3gpp.org/desktopmodules/Specifications/SpecificationDetails.aspx?specificationId=3169)
11. OASIS. *MQTT Version 5.0*. 2019. [https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)
