# Danh mục tài liệu tham khảo và nguồn kiểm chứng

**Ngày lập danh mục: 14/12/2026; rà soát lại ngày 19/12/2026.** Mã [Rxx] được dùng trong bộ tài liệu. Trang REV WIC chính thức được kiểm tra lại ngày 19/12 để chốt hạn 31/12/2026, rubric, thành phần hồ sơ, giới hạn 5 trang và quy định dữ liệu/demo. Các nguồn Việt Nam về triển khai 5G công nghiệp được phân loại theo cơ quan phát hành; số liệu của doanh nghiệp không được coi là benchmark độc lập. Với trang động, ghi ngày truy cập; khi trích tiêu chuẩn, ghi đúng phiên bản và điều khoản sau khi đọc văn bản.

## A. Cuộc thi, nghiên cứu, 5G và an ninh

| Mã | Nguồn | Loại và cách sử dụng |
|---|---|---|
| <a id="r01"></a>R01 | [REV WIC 2026 — trang chính thức](https://revwic.vn/) và [tin tức BTC](https://revwic.vn/tin-tuc) | BTC: hạn nhận hồ sơ 31/12/2026; hồ sơ tối đa 5 trang; thành phần hồ sơ/rubric sơ loại; demo/PoC không bắt buộc; dữ liệu public/tổng hợp/mẫu được chấp nhận nếu khai báo. Đã kiểm tra 19/12/2026; đối chiếu thể lệ/biểu mẫu tải chính thức trước khi nộp. |
| <a id="r02"></a>R02 | [NIST SP 800-207, Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final) | NIST guidance về PE/PA/PEP và ZTA. |
| <a id="r03"></a>R03 | [NISTIR 8259 Series](https://www.nist.gov/itl/applied-cybersecurity/nist-cybersecurity-iot-program/nistir-8259-series) | Trang tập hợp tài liệu an ninh IoT; kiểm tra phiên bản cụ thể. |
| <a id="r04"></a>R04 | [NISTIR 8259A, IoT Device Cybersecurity Capability Core Baseline](https://www.nist.gov/publications/iot-device-cybersecurity-capability-core-baseline) | NIST IoT capabilities; tham khảo yêu cầu, không nhất thiết triển khai hết MVP. |
| <a id="r05"></a>R05 | [3GPP TS 33.501 — Specification Details](https://portal.3gpp.org/desktopmodules/Specifications/SpecificationDetails.aspx?specificationId=3169) | Tiêu chuẩn bảo mật 5G System; ghi release/version khi trích. |
| <a id="r06"></a>R06 | [NIST SP 800-82 Rev.3, OT Security](https://csrc.nist.gov/pubs/sp/800/82/r3/final) | Bản Rev.3 final về OT; không gọi draft Rev.4 là final. |
| <a id="r07"></a>R07 | [GSMA FS.40 — 5G Security Guide v3.0](https://www.gsma.com/solutions-and-impact/technologies/security/gsma_resources/5g-security-guide-version-3-0/) | Hướng dẫn ngành về 5G; không thay tiêu chuẩn. |
| <a id="r08"></a>R08 | [ITU-T X.1818 (09/2024)](https://www.itu.int/rec/T-REC-X.1818-202409-I) | Controls cho vận hành/bảo trì IMT-2020/5G. |
| <a id="r09"></a>R09 | [MITRE ATT&CK for ICS](https://attack.mitre.org/matrices/ics/) | Phân loại threat scenarios; không dùng để tấn công thật. |
| <a id="r10"></a>R10 | [NIST SP 800-55 Vol.1](https://csrc.nist.gov/pubs/sp/800/55/v1/final) | Chọn, ưu tiên, đánh giá, báo cáo measures; final 12/2024. |
| <a id="r11"></a>R11 | [NIST SP 800-55 release announcement](https://csrc.nist.gov/news/2024/nist-releases-volumes-1-and-2-of-sp-800-55) | Bối cảnh volume, uncertainty, data quality và reporting. |
| <a id="r12"></a>R12 | [Viettel High Tech — Private 5G tại Toshiba](https://viettelhightech.com.vn/viettel-high-tech-trien-khai-thanh-cong-mang-5g-private-tai-nha-may-toshiba) | Thông tin do nhà cung cấp triển khai công bố (02/10/2026); ví dụ một nhà máy, không suy rộng; thông số hiệu năng chưa kiểm định độc lập. |
| <a id="r13"></a>R13 | Yaker, K., Ait Salem, B., Appadoo, D., Aitsaadi, N., & Raynal, V. (2026). “Unsupervised CoAP-based anomaly detection in private 5G core network for Industrial-IoT.” *Computer Communications, 257*, 108634. [DOI](https://doi.org/10.1016/j.comcom.2026.108634) | Bài nghiên cứu liên quan anomaly trong CoAP/private 5G. Trong lần rà soát này mới kiểm tra metadata và abstract; chưa trích phương pháp/kết quả chi tiết từ toàn văn. Không đồng nhất CoAP với MQTT. |

## B. MQTT, broker, backend và lưu trữ

| Mã | Nguồn | Sử dụng |
|---|---|---|
| <a id="r14"></a>R14 | [OASIS MQTT Version 5.0](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html) | Protocol, publish/subscribe/topic/QoS; QoS không phải access control. |
| <a id="r15"></a>R15 | [Eclipse Paho MQTT Python docs](https://eclipse.dev/paho/clients/python/docs/) | Client lifecycle, network loop, publish/subscribe. |
| <a id="r16"></a>R16 | [EMQX HTTP Authentication](https://docs.emqx.com/en/emqx/latest/guides/access-control/authn/http.html) | Tài liệu EMQX Enterprise về authn; kiểm tra edition/version. |
| <a id="r17"></a>R17 | [EMQX HTTP Authorization](https://docs.emqx.com/en/emqx/latest/guides/access-control/authz/http.html) | Enterprise docs; allow/deny/ignore và HTTP errors. |
| <a id="r18"></a>R18 | [EMQX Authorization chain](https://docs.emqx.com/en/emqx/latest/guides/access-control/authz/authz.html) | Enterprise docs; chain, no-match, backend failure, cache và active subscriptions. |
| <a id="r19"></a>R19 | [EMQX License FAQ](https://www.emqx.com/en/content/license-faq) | Kiểm tra edition/license; không thay license của release thực tế. |
| <a id="r20"></a>R20 | [Mosquitto Dynamic Security](https://mosquitto.org/documentation/dynamic-security/) | Clients/groups/roles/ACL runtime. |
| <a id="r21"></a>R21 | [FastAPI First Steps](https://fastapi.tiangolo.com/tutorial/first-steps/) | Framework API và docs local. |
| <a id="r22"></a>R22 | [Python Tutorial](https://docs.python.org/3/tutorial/) và [venv](https://docs.python.org/3/library/venv.html) | Python/môi trường ảo. |
| <a id="r23"></a>R23 | [scikit-learn Model Evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html) | Confusion matrix, precision, recall, F-score. |
| <a id="r24"></a>R24 | [SQLite](https://www.sqlite.org/) | Embedded DB cho prototype đơn máy. |
| <a id="r25"></a>R25 | [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html) | Server DB khi cần concurrency/role. |

## C. Giao diện, vận hành và nghiên cứu

| Mã | Nguồn | Sử dụng |
|---|---|---|
| <a id="r26"></a>R26 | [React Learn](https://react.dev/learn) | UI components/state; dự án dùng React trong framework Next.js. |
| <a id="r27"></a>R27 | [Vite Guide](https://vite.dev/guide/) | Tài liệu tham khảo cho Vite nói chung; Vite không thuộc stack hiện tại của repo CellGuard. |
| <a id="r28"></a>R28 | [Docker Compose Quickstart](https://docs.docker.com/compose/gettingstarted/) và [installation](https://docs.docker.com/compose/install/) | Tái lập service/network/volume và cài đặt. |
| <a id="r29"></a>R29 | [MQTTX docs](https://mqttx.app/docs) và [Get Started](https://mqttx.app/docs/get-started) | GUI MQTT client để thử connect/publish/subscribe. |
| <a id="r30"></a>R30 | [GitHub Pull Request Quickstart](https://docs.github.com/en/pull-requests/get-started/quickstart) | PR và review. |
| <a id="r31"></a>R31 | [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow) | Branch/commit/PR workflow. |
| <a id="r32"></a>R32 | [Zotero Quick Start](https://www.zotero.org/support/quick_start_guide) | Thu thập/tổ chức metadata, notes, citations, group library. |
| <a id="r33"></a>R33 | [Mermaid sequence diagrams](https://mermaid.js.org/syntax/sequenceDiagram) và [overview](https://mermaid.js.org/landing/) | Sơ đồ trong Markdown. |
| <a id="r34"></a>R34 | [Open5GS Quickstart](https://open5gs.org/open5gs/docs/guide/01-quickstart/) | Testbed core nâng cao, cần Linux/cấu hình mạng. |
| <a id="r35"></a>R35 | [UERANSIM repository](https://github.com/aligungr/UERANSIM) | Mô phỏng UE/gNB; không tương đương radio vật lý. |
| <a id="r36"></a>R36 | [Prometheus First Steps](https://prometheus.io/docs/introduction/first_steps/) | Metrics tùy chọn cho câu hỏi đo cụ thể. |
| <a id="r37"></a>R37 | [Wireshark User’s Guide](https://www.wireshark.org/docs/wsug_html_chunked/) | Capture lab; TLS payload vẫn có thể được mã hóa. |

## D. Quy tắc trích dẫn

- Trong hồ sơ có thể trích [R02]; danh mục ghi tên, cơ quan/tác giả, năm/version, URL, ngày truy cập.
- Số liệu Viettel ghi “theo công bố của Viettel High Tech”, không mô tả là kiểm định độc lập [R12].
- Chưa đọc toàn văn R13 thì không nêu thuật toán/dataset/kết quả chi tiết.
- Vendor docs chứng minh chức năng do vendor công bố, không là benchmark độc lập.
- Trích tiêu chuẩn phải ghi clause/section và release sau khi đọc đúng văn bản.
- Bối cảnh Pegatron chỉ được diễn đạt là sự kiện được cổng thông tin nhà nước tường thuật; không biến thành tỷ lệ adoption [R42].
- Tin VietnamNet về rào cản là ý kiến tường thuật của diễn giả; dùng để đặt câu hỏi discovery và nêu counterevidence, không ước lượng quy mô thị trường [R47].
- Stack hiện có là Next.js + React + MQTT.js + Aedes + SQLite + Playwright. Tài liệu Vite/Python/Paho/FastAPI/EMQX/Mosquitto chỉ là tài liệu nền hoặc phương án tham khảo, không mô tả code hiện hành [R48–R52].

## E. Tham khảo giải pháp thương mại

Các mô tả dưới đây là tài liệu do chính nhà cung cấp phát hành. Chúng giúp nhận diện tính năng đã tồn tại; không phải đánh giá độc lập về chất lượng, giá, hiệu quả hay phù hợp CellGuard.

| Mã | Nguồn | Cách sử dụng |
|---|---|---|
| <a id="r38"></a>R38 | [Nozomi Guardian overview](https://technicaldocs.nozominetworks.com/guardian/latest/products/guardian/topics/intro/c_guardian.html) | Vendor mô tả asset discovery, network visualization và anomaly detection cho ICS/OT/IoT. |
| <a id="r39"></a>R39 | [Claroty Continuous Threat Detection](https://www.claroty.com/industrial-cybersecurity/ctd) | Vendor mô tả asset discovery/inventory, virtual zones và threat detection. |
| <a id="r40"></a>R40 | [Cisco Cyber Vision](https://www.cisco.com/site/us/en/products/security/industrial-security/cyber-vision/index.html) | Vendor mô tả OT visibility, asset behavior và custom alerts/rules. |
| <a id="r41"></a>R41 | [Forescout eyeInspect documentation](https://docs.forescout.com/Home/Content/eyeinspect-landing.htm) và [Asset Inventory](https://docs.forescout.com/eyeinspect/eyeinspect-rn-api-user-guide/eyeinspect-user-guide/asset_inventory.htm) | Vendor docs về inventory, asset/network visibility và OT plugin. |

## F. Bối cảnh Việt Nam, IIoT và nghiên cứu học thuật bổ sung

| Mã | Nguồn | Loại và giới hạn sử dụng |
|---|---|---|
| <a id="r42"></a>R42 | [Make in Viet Nam / Bộ TT&TT — nhà máy Pegatron dùng 5G riêng](https://makeinvietnam.mic.gov.vn/baiviet/Doi-tac-Apple-dung-mang-rieng-5G-tai-Viet-Nam-BW7Tdoq9Ke) | Cổng thông tin nhà nước đăng tin về thử nghiệm Pegatron ở Hải Phòng (20/07/2023); thông tin sự kiện, không phải kiểm toán độc lập hay bằng chứng phổ biến nhu cầu. |
| <a id="r43"></a>R43 | [ITU-T Y.4228 (08/2024), Requirements and framework of IIoT infrastructure for smart manufacturing](https://www.itu.int/rec/T-REC-Y.4228-202408-I) | Khuyến nghị ITU-T đang có hiệu lực; nền tảng yêu cầu/khung tham chiếu IIoT, bao gồm quản lý chính sách truy cập; trích theo clause trong PDF. |
| <a id="r44"></a>R44 | [5G-ACIA, NPNs for Industrial Scenarios](https://5g-acia.org/whitepapers/npns-for-industrial-scenarios/) | White paper của liên minh ngành, mô tả use case và phương án triển khai mạng phi công cộng; không phải khảo sát độc lập thị trường Việt Nam. |
| <a id="r45"></a>R45 | Ahmed, S. F. et al. (2024). “Toward a Secure 5G-Enabled Internet of Things: A Survey on Requirements, Privacy, Security, Challenges, and Opportunities.” *IEEE Access, 12*, 13125–13145. [DOI](https://doi.org/10.1109/ACCESS.2024.3352508) | Bài tổng quan học thuật peer-reviewed về 5G-IoT; dùng cho khung lý thuyết/security, không suy ra thực trạng nhà máy Việt Nam. |
| <a id="r46"></a>R46 | Ragothaman, K., Wang, Y., Rimal, B., & Lawrence, M. (2023). “Access Control for IoT: A Survey of Existing Research, Dynamic Policies and Future Directions.” *Sensors, 23*(4), 1805. [DOI](https://doi.org/10.3390/s23041805) | Bài tổng quan peer-reviewed về mô hình/yêu cầu access control IoT; nêu tính dị thể và không có mô hình one-size-fits-all. |
| <a id="r47"></a>R47 | [VietnamNet — “5G for business: Vietnam’s next digital frontier”](https://vietnamnet.vn/en/5g-for-business-vietnam-s-next-digital-frontier-2479225.html) | Báo chí tường thuật ý kiến chuyên gia/doanh nghiệp về rào cản tích hợp, tự động hóa và tốc độ triển khai; dùng như bằng chứng thứ cấp định tính, không phải thống kê đại diện. Truy cập 19/12/2026. |

## G. Tài liệu chính thức cho stack hiện có

| Mã | Nguồn | Dùng để học/kiểm tra |
|---|---|---|
| <a id="r48"></a>R48 | [Next.js App Router documentation](https://nextjs.org/docs/app) | Cấu trúc route, page/layout và ranh giới server/client; dự án dùng Next.js, không dùng Vite. |
| <a id="r49"></a>R49 | [MQTT.js — repository and API examples](https://github.com/mqttjs/MQTT.js) | Client MQTT JavaScript/TypeScript: connect, publish, subscribe, events; đối chiếu phiên bản khóa trong `package-lock.json`. |
| <a id="r50"></a>R50 | [Aedes — broker documentation/examples](https://github.com/moscajs/aedes/tree/main/docs) | Tạo broker và hook xác thực/ủy quyền; dự án ghim Aedes 2.1.0, đối chiếu đúng version trước khi diễn giải hành vi. |
| <a id="r51"></a>R51 | [Node.js SQLite API](https://nodejs.org/api/sqlite.html) | `node:sqlite`/`DatabaseSync`; API thay đổi giữa các phiên bản Node, cần đối chiếu trường `engines`. |
| <a id="r52"></a>R52 | [Playwright Test — installation and usage](https://playwright.dev/docs/intro) | Khởi tạo/chạy E2E và trace viewer; sử dụng qua script/config có sẵn trong repo. |
