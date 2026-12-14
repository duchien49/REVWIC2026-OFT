# Vai trò M4 — Frontend, Simulator và QA

## Mục tiêu
Biến API/policy thành dashboard dễ hiểu; tạo scenario lặp lại và evidence tin cậy; giúp nhóm chứng minh expected behavior mà không chạm mạng thật.

## Ownership
- React dashboard: device list, alerts, audit, empty/error/loading states.
- Simulator có identity riêng và scenario configuration.
- Test matrix với expected outcomes/labels.
- QA logs/screenshots, regression run, issue report.
- Demo script ghi rõ synthetic/lab.

## Acceptance criteria
- UI không hiện password/token/private key.
- Alert có device, rule, evidence, timestamp, state.
- Dashboard không tuyên bố broker đã enforce nếu chưa có decision/broker evidence.
- Simulator tạo normal, unknown/revoked, topic deny, rate deviation.
- Mỗi run có run_id/scenario_id và labels.
- Test failure được ghi lại, không xóa để làm đẹp kết quả.
- Screenshot/log scrub secrets; demo luôn có cleanup.

## Handoff/API agreement
Trước UI, chốt response JSON/pagination/error/loading behavior với Nguyễn Trọng. Khi API đổi, cập nhật mock data/schema, tránh tự suy ra field names.