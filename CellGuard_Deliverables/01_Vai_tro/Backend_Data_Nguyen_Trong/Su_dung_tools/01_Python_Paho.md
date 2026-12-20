# Công cụ M3 — Python, venv và Paho MQTT

## 1. Tạo môi trường trên Windows PowerShell
Python venv cô lập package theo dự án [R22].

~~~powershell
py --version
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install fastapi uvicorn paho-mqtt
python -m pip freeze > requirements.txt
~~~

Nếu activation script bị chặn, gọi interpreter trực tiếp:

~~~powershell
.\.venv\Scripts\python.exe -m pip install fastapi uvicorn paho-mqtt
.\.venv\Scripts\python.exe -m pip freeze > requirements.txt
~~~

Không đổi execution policy toàn máy chỉ để activate. Commit requirements, không commit .venv.

## 2. Paho lifecycle
Paho cung cấp MQTT client, callbacks và network loop [R15]. Xác nhận API phù hợp version cài.

~~~python
import json
import os
import paho.mqtt.client as mqtt
from paho.mqtt.enums import CallbackAPIVersion

client = mqtt.Client(CallbackAPIVersion.VERSION2, client_id="sensor-a")
client.username_pw_set("sensor-a", os.environ["CELLGUARD_LAB_PASSWORD"])
client.connect("127.0.0.1", 1883, keepalive=60)
client.loop_start()
info = client.publish(
    "plant/zone-a/sensor-a/telemetry",
    json.dumps({"temp": 23.4}),
    qos=1,
)
info.wait_for_publish()
client.disconnect()
client.loop_stop()
~~~

Đây là khung lab. Xử lý callback/disconnect/error; loop phải chạy để process network. Dùng loop_start hoặc loop_forever theo cách chạy chương trình.

## 3. Bài tập
1. Chạy subscriber/publisher localhost.
2. Mỗi client dùng identity lab riêng.
3. Gửi topic allow và topic deny.
4. Đối chiếu client result, broker log, backend decision id.
5. Đóng client sạch; không in secret ra console.

## Lỗi thường gặp
Không chạy network loop; publish trước khi connect; không chờ publish hoàn tất; dùng trùng client_id; nhầm local queue acceptance với broker authorization; hard-code password.

Nguồn: [Python venv](../../../03_So_khao/02_References/Reference_Register.md#r22), [Paho](../../../03_So_khao/02_References/Reference_Register.md#r15), [MQTT](../../../03_So_khao/02_References/Reference_Register.md#r14).