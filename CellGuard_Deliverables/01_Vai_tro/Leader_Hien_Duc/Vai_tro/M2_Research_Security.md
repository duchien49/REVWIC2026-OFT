# Vai trò M2 — Hiền Đức, Research & Security Lead

## Mục tiêu

Giữ lý thuyết và threat model đúng phạm vi; policy/test thể hiện subject/action/resource; ngăn phóng đại claim về bảo mật, 5G hoặc AI.

## Bàn giao

- Literature matrix NIST/3GPP/GSMA/ITU/MITRE và nguồn liên quan.
- Trust boundary, asset list, threat/risk register.
- Policy matrix device/action/topic/effect/reason.
- Test scenarios, expected outcomes, labels và evidence.
- Ethics/data note cho interview, synthetic data và lab.
- Review các claim Zero Trust, 5G secure, AI/anomaly và fail-closed.

## Checklist review

- [ ] Authn và authz tách biệt; device/app identity tách subscriber identity.
- [ ] Broker thực thi deny; UI không phải enforcement.
- [ ] Unknown/revoked/no-match/service outage có scenario.
- [ ] Ghi đúng broker thực tế: demo hiện dùng Aedes in-process. Chỉ đánh giá EMQX/Mosquitto fallback nếu proposal tương lai yêu cầu; khi đó mô tả policy sync/HTTP authorizer theo đúng version/edition.
- [ ] Không lưu secret rõ hoặc log secret.
- [ ] Alert có evidence/reason; không tự động gắn nhãn attack.
- [ ] Kịch bản chỉ lab; production response cần phê duyệt con người.
- [ ] Claim 5G gắn với use case; citation trỏ đúng release.

## Phân tách M1/M2 và thành viên khác

M2 sở hữu nội dung/review bảo mật; M1 sở hữu ưu tiên/tích hợp hồ sơ/phê duyệt. Nguyễn Trọng sở hữu backend; Quốc Vinh sở hữu scenario runner/QA. Hiền Đức review, không thay owner triển khai.
