# Requirements và tiêu chí nghiệm thu CellGuard

**Trạng thái:** baseline thiết kế; chưa đồng nghĩa đã triển khai.

Rà code ngày 19/12: dashboard, simulator, Aedes policy hooks, SQLite, alerts/audit/export và test source có trong repo. Chưa có test execution evidence được xác nhận; cột acceptance dưới đây không được hiểu là pass nếu không có log. Tham chiếu triển khai: [kiến trúc hiện hành](../03_System_Architecture/Current_Architecture.md).

## Functional requirements

| ID | Yêu cầu | Ưu tiên | Acceptance evidence |
|---|---|---:|---|
| FR-01 | Đăng ký device_id, client_id, type, role, status | Must | Unknown identity bị deny; ID duy nhất |
| FR-02 | Xác minh credential/state khi connect nếu adapter hỗ trợ | Should | Active allow; revoked/unknown deny |
| FR-03 | Authorize publish/subscribe theo identity/action/topic | Must | Allowed topic allow; ngoài quyền deny |
| FR-04 | Default deny khi policy không match | Must | No-match test cho ra deny tại broker |
| FR-05 | Ghi decision id, reason, policy version, time, latency | Must | Mỗi decision truy vết được request |
| FR-06 | Thu metadata với scenario_id/run_id/label | Must | Record có source tag |
| FR-07 | Rule alert, ví dụ publish rate vượt threshold | Should | Alert có count/window/threshold/device |
| FR-08 | Audit policy/admin changes với before/after/actor | Should | Thay đổi truy vết được |
| FR-09 | Dashboard device/alert/audit | Should | Có loading/empty/error states; không lộ secret |
| FR-10 | Revoke/quarantine chỉ tác động lab | Must | Không outbound action tới production |

## Non-functional requirements

| ID | Yêu cầu | Tiêu chí |
|---|---|---|
| NFR-01 | Least privilege | Topic wildcard được rà soát |
| NFR-02 | Failure behavior | No-match/backend failure không mở quyền theo config đã xác minh |
| NFR-03 | Secret safety | Không password/token/private key trong git/API/logs |
| NFR-04 | Reproducibility | Ghi commit, version, config, scenario, seed, machine, raw results |
| NFR-05 | Auditability | Decision/alert có id, timestamp, reason/evidence |
| NFR-06 | Privacy | Synthetic/public mặc định; participant data consented/anonymized |
| NFR-07 | Performance reporting | Baseline/CellGuard cùng môi trường; n, median/P95, limits |
| NFR-08 | Safety | Lab only; không PLC/SCADA/production control |

## Acceptance mapping

Dùng [Scenario Matrix](../05_Project_Documentation/Scenario_Matrix.md). Gate MVP complete khi FR-01, FR-03, FR-04, FR-05, FR-10 đạt trong lab. Các mục Should có thể vào roadmap.

## Out of scope

5G core/SIM auth implementation; production OT isolation; ML model; security certification; high-scale guarantees; all-protocol support; universal attack detection.
