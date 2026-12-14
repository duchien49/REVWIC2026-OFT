# M4 theory 3 — QA, metrics và reproducibility

## QA levels
- **Unit:** schema validation, topic matching, rule threshold.
- **Integration:** API ↔ DB; broker ↔ authz endpoint.
- **System scenario:** simulator → broker → backend → alert/UI.
- **Manual usability:** operator có hiểu reason/evidence và trạng thái không?
- **Regression:** chạy lại fixed scenarios sau thay đổi policy/API.

## Classification metrics
TP/FP/TN/FN dựa trên pre-defined scenario label. Precision = TP/(TP+FP); recall = TP/(TP+FN); F1 harmonic mean; FPR = FP/(FP+TN). Cần ghi mẫu số và class counts; khi denominator bằng 0, báo N/A thay vì tự đặt 0/100. Công thức tham khảo scikit-learn [R23].

## Latency
Định nghĩa start/end timestamps rõ. Decision latency đo request đến response; detection latency đo event đầu tiên đến alert; enforcement delay đo policy change tới broker effect. Dùng cùng clock source, monotonic timer trong cùng process nếu có thể. Báo median/P95 cùng n; n nhỏ thì nêu biến thiên và giới hạn.

## Reproducibility bundle
- commit id, version/dependencies;
- broker edition/config, DB schema;
- host/OS/CPU/RAM;
- scenario files/seed;
- test start time, repetitions, QoS/rate;
- raw results (CSV/JSON), logs đã scrub secrets;
- script/command chạy;
- metric computation version.

## Báo lỗi
Issue ghi environment, steps, expected/actual, logs/screenshot, severity, repeatability. Che username/token/host nhạy cảm trước khi đính kèm.
Nguồn metric: [scikit-learn](../../../02_References/Reference_Register.md#r23), [NIST SP 800-55](../../../02_References/Reference_Register.md#r10).