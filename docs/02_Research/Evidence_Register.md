# Evidence Register — claim, nguồn và giới hạn

**Ngày rà soát:** 19/12/2026. Mục này phân biệt nguồn bối cảnh công khai với xác nhận người dùng. Không tìm thấy interview record/consent trong deliverables khi rà repository; thành viên có thể bổ sung evidence đã scrub nếu có thực hiện ngoài repo.

| ID | Claim dự kiến | Evidence/source | Loại | Điều nguồn hỗ trợ | Điều nguồn không hỗ trợ | Trạng thái |
|---|---|---|---|---|---|---|
| E01 | 5G Private đã có ví dụ triển khai công nghiệp ở Việt Nam | Viettel High Tech/Toshiba [R12] | Provider press release | Một dự án và các thông số do provider công bố | Không chứng minh nhu cầu/security gap của toàn ngành; không kiểm định độc lập | Được dùng có giới hạn |
| E02 | Device identification/access control là mối quan tâm trong IoT cybersecurity | NISTIR 8259A [R04] | NIST publication | Baseline capability groups cần xem xét | Không chứng minh từng nhà máy thiếu capability | Theory baseline |
| E03 | 5G System có security architecture riêng | 3GPP TS 33.501 [R05] | Standard | 5G security procedures/architecture | Không chứng minh app/MQTT device authorization được giải quyết hoàn toàn | Theory boundary |
| E04 | Commercial OT/IoT platforms đã công bố visibility/anomaly capabilities | Product docs [R38–R41] | Vendor claims | Prior art/product feature positioning | Không phải benchmark độc lập, không so hiệu năng | Related-work context |
| E05 | MQTT broker can enforce publish/subscribe policies | OASIS + broker docs [R14, R17–R20] | Standard/vendor docs | Protocol and documented broker features | Không chứng minh CellGuard integration đã chạy | Feasibility source |
| E06 | Người vận hành gặp pain point cụ thể về inventory/topic access/anomaly | Interview records | Primary evidence | Chỉ các participants đã trao đổi, trong bối cảnh cụ thể | Không suy rộng mẫu nhỏ thành thị trường | **Chưa có trong workspace; cần điền nếu nhóm thực hiện** |
| E07 | Rule-based CellGuard cải thiện detection so với ACL | Controlled experiments | Project result | Chỉ scenarios/configurations đã chạy | Không khái quát production/attacks | **Chưa đo** |
| E08 | Có ví dụ công khai gắn private 5G với sản xuất tại Việt Nam | Pegatron qua cổng MIC [R42]; Toshiba qua Viettel High Tech [R12] | Một nguồn nhà nước tường thuật, một provider report | Có case để dẫn bối cảnh; không cho biết adoption rate, need hay hiệu quả độc lập | Bối cảnh có giới hạn |
| E09 | Có rào cản adoption/integration private 5G được chuyên gia/doanh nghiệp phản ánh | VietnamNet [R47] | Báo chí/ý kiến chuyên gia | Tạo counterevidence và discovery questions | Không phải survey đại diện hay thống kê toàn ngành |
| E10 | IIoT/access control có framework và nghiên cứu liên quan | ITU-T Y.4228 [R43], Ahmed et al. [R45], Ragothaman et al. [R46] | Recommendation + peer-reviewed surveys | Định hướng requirement/security | Không chứng minh prototype compliance hoặc nhu cầu Việt Nam |
| E11 | Repo có source prototype dashboard/MQTT/policy/alert/run export | Code trong repo; [architecture](../03_System_Architecture/Current_Architecture.md) | Source inspection | Chứng minh code hiện diện | Không chứng minh test pass, production readiness hoặc authorship cá nhân |

## Evidence quality rules

1. Mỗi statement trong proposal có E-ID hoặc citation.
2. Nguồn provider/vendor phải được ghi đúng loại; dùng “nhà cung cấp công bố”.
3. Source standard có thể xác lập requirement/layer, không xác lập prevalence của pain point.
4. Interview quotes chỉ dùng với permission rõ; không ghi tên nếu không cần.
5. Test results phải liên kết run id, commit, config, scenario label và raw data.
6. Claim chưa đủ evidence được chuyển thành question/hypothesis/next step.
