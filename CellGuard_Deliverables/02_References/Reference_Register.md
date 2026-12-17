# Danh mục tài liệu tham khảo và nguồn kiểm chứng

**Ngày lập danh mục: 14/12/2026; rà soát lại ngày 17/12/2026.** Mã [Rxx] được dùng trong bộ tài liệu. Trang REV WIC được kiểm tra lại để xác nhận hạn 31/12, rubric, giới hạn 5 trang và yêu cầu về dữ liệu/demo; EMQX authorization/failure behavior cũng được rà lại. Với trang động, ghi ngày truy cập; khi dùng tiêu chuẩn, ghi release/version và section sau khi mở văn bản.

## A. Cuộc thi, nghiên cứu, 5G và an ninh

| Mã | Nguồn | Loại và cách sử dụng |
|---|---|---|
| <a id="r01"></a>R01 | [REV WIC 2026 — trang chính thức](https://revwic.vn/) và [tin tức BTC](https://revwic.vn/tin-tuc) | BTC: hạn nhận hồ sơ 31/12/2026; hồ sơ tối đa 5 trang; rubric sơ loại; demo/PoC không bắt buộc; dữ liệu công khai/tổng hợp/mẫu được chấp nhận nếu khai báo. Đã kiểm tra 17/12/2026; đối chiếu thể lệ/biểu mẫu tải chính thức trước khi nộp. |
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
| <a id="r12"></a>R12 | [Viettel High Tech — Private 5G tại Toshiba](https://viettelhightech.com/viettel-high-tech-trien-khai-thanh-cong-mang-5g-private-tai-nha-may-toshiba) | Nguồn do vendor công bố; ví dụ Việt Nam, không suy rộng. |
| <a id="r13"></a>R13 | [Yaker et al. (2026), DOI 10.1016/j.comcom.2026.108634](https://doi.org/10.1016/j.comcom.2026.108634) | Bài liên quan CoAP anomaly/private 5G IIoT. Metadata/DOI đã kiểm tra; cần đọc toàn văn trước khi tóm tắt kết quả. |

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
| <a id="r26"></a>R26 | [React Learn](https://react.dev/learn) | UI components/state. |
| <a id="r27"></a>R27 | [Vite Guide](https://vite.dev/guide/) | Dev/build; docs kiểm tra ngày 14/12 nêu Node.js 20.19+ hoặc 22.12+, cần kiểm tra khi cài. |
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

## E. Tham khảo giải pháp thương mại

Các mô tả dưới đây là tài liệu do chính nhà cung cấp phát hành. Chúng giúp nhận diện tính năng đã tồn tại; không phải đánh giá độc lập về chất lượng, giá, hiệu quả hay phù hợp CellGuard.

| Mã | Nguồn | Cách sử dụng |
|---|---|---|
| <a id="r38"></a>R38 | [Nozomi Guardian overview](https://technicaldocs.nozominetworks.com/guardian/latest/products/guardian/topics/intro/c_guardian.html) | Vendor mô tả asset discovery, network visualization và anomaly detection cho ICS/OT/IoT. |
| <a id="r39"></a>R39 | [Claroty Continuous Threat Detection](https://www.claroty.com/industrial-cybersecurity/ctd) | Vendor mô tả asset discovery/inventory, virtual zones và threat detection. |
| <a id="r40"></a>R40 | [Cisco Cyber Vision](https://www.cisco.com/site/us/en/products/security/industrial-security/cyber-vision/index.html) | Vendor mô tả OT visibility, asset behavior và custom alerts/rules. |
| <a id="r41"></a>R41 | [Forescout eyeInspect documentation](https://docs.forescout.com/Home/Content/eyeinspect-landing.htm) và [Asset Inventory](https://docs.forescout.com/eyeinspect/eyeinspect-rn-api-user-guide/eyeinspect-user-guide/asset_inventory.htm) | Vendor docs về inventory, asset/network visibility và OT plugin. |
