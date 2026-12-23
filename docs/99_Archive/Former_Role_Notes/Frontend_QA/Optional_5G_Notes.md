# Công cụ tùy chọn — Open5GS, UERANSIM, Prometheus, Wireshark

Đây là công cụ nâng cao sau khi use case, proposal và luồng MQTT cơ bản ổn định. Không để chúng chặn hồ sơ sơ loại.

## Open5GS + UERANSIM
Open5GS cung cấp phần mềm core 4G/5G; UERANSIM mô phỏng UE/gNB. Theo quickstart/repository, cần môi trường Linux và cấu hình PLMN/TAC/network interfaces; đây là testbed, không radio vật lý [R34–R35].

Quy trình an toàn:
1. Dùng VM/lab riêng và đọc đúng release quickstart.
2. Không mở traffic route ra mạng không tin cậy.
3. Dùng subscriber test data; không nhập SIM/company subscriber secrets.
4. Ghi rõ version/config và chức năng được mô phỏng.
5. Đo riêng “5G registration/connectivity” và “CellGuard MQTT authorization”; một kết quả không chứng minh cái kia.

## Prometheus
Chỉ thêm khi đã xác định metric cần thu như request count/decision latency/CPU; đặt retention/labels hợp lý và tránh label chứa device secret hoặc thông tin nhận diện [R36].

## Wireshark
Capture chỉ trong lab được phép. Dùng display filters theo protocol/endpoint để kiểm tra MQTT/TCP/TLS handshake. Khi TLS bật, payload có thể được mã hóa; packet capture không tự động giải mã nội dung. Scrub IP/device IDs trước khi chia sẻ [R37].