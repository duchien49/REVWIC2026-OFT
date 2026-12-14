# Công cụ M4 — React và Vite

## Dùng để làm gì
React xây UI components/state [R26]. Vite cung cấp development server/build [R27]. Cho MVP, dashboard gồm Devices, Alerts, Audit; không cần UI tự cấu hình mọi policy.

## Điều kiện cài
Kiểm tra Node.js theo Vite guide. Tại lần rà nguồn 14/12/2026, hướng dẫn nêu Node 20.19+ hoặc 22.12+; xác minh lại bản hiện hành trước khi cài [R27].

~~~powershell
node --version
npm --version
npm create vite@latest cellguard-dashboard -- --template react-ts
cd cellguard-dashboard
npm install
npm run dev
~~~

## Cấu trúc component gợi ý
App shell → Nav → DevicesPage / AlertsPage / AuditPage → reusable StatusBadge, DataTable, ErrorState. Đưa API access vào service/module riêng; không fetch trực tiếp lặp lại trong mọi cell.

## API integration
1. Chốt TypeScript types với backend response.
2. Dùng base URL từ local config/environment.
3. Xử lý loading/error/empty/stale.
4. Không hard-code secret trong frontend; mọi secret build-time có thể bị lộ.
5. Gọi query API read-only cho list; admin mutation cần authn, validation, confirmation, audit.
6. Chạy lint/build theo package scripts nếu repository có cấu hình.

## Accessibility/usability
Label inputs, keyboard navigation, visible focus, semantic table headings, status text không chỉ dùng màu. Không hiển thị raw payload/topic data ngoài scope.