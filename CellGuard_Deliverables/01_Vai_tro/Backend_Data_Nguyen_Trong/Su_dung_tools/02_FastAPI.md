# Công cụ M3 — FastAPI

## Dùng để làm gì
FastAPI tạo HTTP API cho registry, policy, alert, audit và broker callback. OpenAPI docs được tạo tự động [R21]. FastAPI không thay broker enforcement.

## Bước chạy
Tạo main.py:

~~~python
from fastapi import FastAPI

app = FastAPI(title="CellGuard API")

@app.get("/health")
def health():
    return {"status": "ok"}
~~~

Cài và chạy trong venv:

~~~powershell
python -m pip install fastapi uvicorn
uvicorn main:app --reload --host 127.0.0.1 --port 8000
~~~

Mở /docs trên local host để xem schema và gửi request. Chỉ bind 0.0.0.0 nếu cần truy cập từ máy khác và đã kiểm soát network.

## Thứ tự endpoint
1. GET /health.
2. POST /internal/mqtt/authorize: validate body, tra identity/policy, trả result.
3. POST/GET /api/devices.
4. POST/GET /api/policies: validate/update + audit.
5. GET /api/alerts, GET /api/audit: giới hạn/phân trang.

## Security/error handling
- Pydantic schema validate input.
- Không trả traceback/password/policy secrets.
- Admin API cần authentication trước khi bind ra ngoài.
- Dùng HTTP status/JSON contract broker yêu cầu; không giả định response tự thiết kế được broker hiểu.
- Ghi request id, latency, internal reason.
- CORS chỉ cho origin dashboard cần thiết.
- /docs hợp lab; production cần review.

## Acceptance
Gửi request allow, deny, malformed, unknown, revoked; đối chiếu API, decision/audit DB và broker behavior.
Nguồn: [FastAPI](../../../03_So_khao/02_References/Reference_Register.md#r21).