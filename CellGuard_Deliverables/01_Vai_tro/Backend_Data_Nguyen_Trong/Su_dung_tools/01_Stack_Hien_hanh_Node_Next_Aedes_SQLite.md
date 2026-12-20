# M3 tools — stack backend hiện hành của demo

## Stack và version repo

Đọc `package.json`/`package-lock.json` trước khi cài: Node `>=24.15`, TypeScript ~5.9, Next.js 16.5.3, MQTT.js 5.18.0, Aedes 2.1.0, Zod 4.6.7, `node:sqlite`; Playwright 1.66.1 cho E2E. Dùng `npm ci` để cài chính xác lockfile. Tài liệu [Next.js](../../../03_So_khao/02_References/Reference_Register.md#r48), [MQTT.js](../../../03_So_khao/02_References/Reference_Register.md#r49), [Aedes](../../../03_So_khao/02_References/Reference_Register.md#r50), [Node SQLite](../../../03_So_khao/02_References/Reference_Register.md#r51).

Python/Paho, FastAPI, EMQX và Mosquitto là lựa chọn trong tài liệu nghiên cứu cũ hoặc có thể đánh giá ở giai đoạn sau; chúng không phải dependency/runtime hiện tại. Nếu đổi broker phải cập nhật ADR, threat model, adapter/API, scenario matrix và nguồn chính thức theo đúng phiên bản.

## Chạy local và điểm cần đọc

```powershell
npm ci
npm run dev
```

Mở `http://127.0.0.1:3000`; database mặc định tạo `cellguard.sqlite3` ở project working directory, có thể dùng `.env.local`/`CELLGUARD_DB` theo README để cô lập lab. Không đưa DB có dữ liệu participant/device identifiers vào public repo.

Đọc code theo luồng:

1. `src/backend/src/api/controller.ts`: route dispatch, verify/parse JSON, export/error response.
2. `src/backend/src/schemas/input.ts`: operation/query schemas Zod.
3. `src/backend/src/dto/contracts.ts`: Device/Decision/Alert/RunRecord/Overview.
4. `src/backend/src/services/lab.ts`: serialization of runs, scenario orchestration, error lifecycle.
5. `src/backend/src/infra/broker.ts`: Aedes hooks, MQTT lifecycle, observer delivery.
6. `src/backend/src/services/policy.ts`: identity/status/topic rule, static ACL shadow, rate meter.
7. `src/backend/src/infra/database.ts` + `repositories/repository.ts`: schema, transaction, queries, export.
8. [API Contract thực tế](../../../05_Thiet_ke_ky_thuat/06_API_Contract_Actual.md) và [kiến trúc hiện hành](../../../00_Tong_quan/02_Kien_truc_hien_hanh.md).

## Debug request theo API

- UI truyền request qua `src/frontend/src/services/api.ts`.
- Zod parse before dispatch; request sai trả 400/422, local middleware từ chối host/origin/headers ngoài policy hiện có.
- `Lab.execute` giới hạn một scenario run concurrent trong cùng process. `run`/`fleet` tạo run ID và run row.
- Aedes tạo trên loopback port ngẫu nhiên, không phải daemon tại 1883. MQTT.js test client kết nối port này nội bộ rồi broker được đóng.
- Decisions chỉ lưu sau khi observer xác nhận kết quả exchange. Run errors ghi class lỗi an toàn, decision count `null` nếu không biết đủ kết quả.
- Export JSON là evidence package; thiếu CPU/RAM/transport/repetitions phải bổ sung QA note.

## Lưu export có thể tái lập

Sau khi chạy các scenario và xác nhận server đang nghe trên loopback, lưu snapshot export bằng PowerShell:

```powershell
New-Item -ItemType Directory -Force .\qa-evidence | Out-Null
Invoke-WebRequest -Uri 'http://127.0.0.1:3000/api/lab?view=export' -OutFile '.\qa-evidence\cellguard-lab.json'
```

Trong JSON, kiểm tra `manifest`, `runs`, `decisions`, `alerts`, `audit` và `config`. Ghi SHA/commit, thời điểm export, OS/Node, scenario, operator và repetitions trong QA record; export không tự thu CPU/RAM hoặc điều kiện transport. Không commit artifact chưa rà dữ liệu.

## Chạy kiểm tra và lưu bằng chứng

Script repo có: `npm run typecheck`, `npm run format:check`, `npm test`, `npm run test:e2e`; E2E config ở `config/playwright.config.ts`, SQLite `:memory:`, port 3105, Chrome mặc định. Sau khi nhóm thống nhất, ghi commit, Node/OS/browser, lệnh, exit code, raw output, JSON export và issue. Không tự sửa expected label sau khi xem result.

Review tài liệu/code lần này không chạy tests; không ghi “pass” đến khi M3 thực thi và lưu log.

## Security boundaries cần giữ

- Local middleware không phải admin login; không expose Next.js/dev server, API port hay broker listener ra mạng không tin cậy.
- Credential synthetic ngắn hạn; không log/copy password ra screenshot.
- Aedes listener chỉ loopback/on-demand; không có EMQX HTTP authorization chain để kiểm thử.
- Topic policy của demo là exact per-device telemetry topic; wildcard enterprise policy chưa được triển khai.
- `latencyMs` là evaluate-function timing, không phải MQTT/network/5G latency.

