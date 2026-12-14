# Công cụ Hiền Đức — GitHub, Zotero và Mermaid

## 1. GitHub Issues, branches, pull requests

GitHub Flow tổ chức thay đổi theo branch và PR để review [R30–R31].

~~~powershell
git clone <repository-url>
cd cellguard-5g
git switch -c docs/problem-evidence
git status
git add .
git commit -m "Add user research evidence matrix"
git push -u origin docs/problem-evidence
~~~

Quy trình: issue có outcome/acceptance/owner → branch nhỏ → commit → PR nêu mục đích/evidence → reviewer đọc → merge. Không commit password, token, private key, real .env, interview notes có định danh hay dữ liệu doanh nghiệp chưa được phép. Với nhóm nhỏ, main + feature branches thường đủ nếu nhóm thống nhất.

## 2. Zotero quản lý nguồn

Zotero thu thập metadata, collections/tags/notes, citations và group library [R32].

1. Cài Zotero Desktop và browser connector từ trang chính thức.
2. Tạo collection CellGuard 5G, nhóm Standards, Academic, Vendor docs, WIC & Vietnam context.
3. Thêm nguồn qua DOI/URL; kiểm tra title, author, year, version, publisher.
4. Dùng tags: theory, mqtt, 5g, ot, tool, claim-verified, read-fulltext.
5. Ghi note bằng lời mình: section/page, claim hỗ trợ, giới hạn, ngày đọc.
6. Dedupe và sửa metadata trước khi cite.
7. Xuất citation theo format hồ sơ; mã Rxx là registry của nhóm, không tự sinh từ Zotero.

Không coi abstract/search snippet là toàn văn đã đọc. Với bài R13, chưa viết claim khoa học chi tiết trước khi đọc đầy đủ.

## 3. Mermaid

Mermaid mô tả sơ đồ bằng text và hỗ trợ diagrams trong Markdown [R33].

1. Chọn flowchart cho component/data flow; sequenceDiagram cho request lifecycle.
2. Mỗi node là component/action; mũi tên ghi protocol/data.
3. Vẽ trust boundary; đánh dấu 5G là transport/context.
4. Đối chiếu sơ đồ với architecture text/API contract.
5. Nếu renderer lỗi, giữ source trong Markdown làm bản chuẩn.

## Đầu ra

Issues/PR đã review, Zotero collection/literature matrix, sơ đồ khớp text và citation audit.