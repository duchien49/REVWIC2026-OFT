# Quốc Vinh — M4 Frontend/Simulator/QA

**Cơ sở đào tạo:** Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh (UTH). **Đề tài:** CellGuard — an ninh mạng và kỹ thuật dữ liệu cho IIoT trong bối cảnh 5G riêng.

M4 sở hữu góc nhìn người dùng, dashboard MVP, simulator/scenario runner và bằng chứng QA. UI là công cụ trình bày và quan sát; broker/backend mới quyết định/enforce policy.

## Học theo thứ tự

1. [UI/data flow/accessibility](Ly_thuyet/01_Frontend_Data_Flow.md)
2. [Simulator, scenario và ground truth](Ly_thuyet/02_Simulator_Ground_Truth.md)
3. [QA metrics và reproducibility](Ly_thuyet/03_QA_Metrics.md)
4. [Vai trò M4](Vai_tro/M4_Frontend_Simulator_QA.md)
5. Tools: [stack hiện tại](Su_dung_tools/01_Stack_Hien_tai_Next_MQTT.md), [MQTTX và scenario QA](Su_dung_tools/02_MQTTX_Scenario_QA.md), [lab tools tùy chọn](Su_dung_tools/03_Optional_5G_Observability.md).

## Bàn giao đầu tiên

Trong repo đã có dashboard, simulator synthetic, scenario config, trang alert/history/metrics và các bộ test unit/integration/E2E. Xem [tiến độ M4 ngày 19/12/2026](04_Tien_do_M4_2026-12-19.md) để phân biệt phần code có mặt với phần chưa được kiểm chứng. Bàn giao còn lại: review UI thủ công, chạy/lưu QA evidence, ảnh demo đã scrub, danh sách lỗi và xác nhận phần việc cá nhân với nhóm.
