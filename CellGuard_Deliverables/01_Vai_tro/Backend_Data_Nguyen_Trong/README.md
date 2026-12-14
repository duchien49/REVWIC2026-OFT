# Nguyễn Trọng — M3 Backend/Data
M3 sở hữu luồng MQTT request → policy decision → persistence/audit. Ưu tiên correctness, deny-by-default, secret handling và API contract.
## Học theo thứ tự
1. [MQTT, identity, authn/authz](Ly_thuyet/01_MQTT_identity_authz.md)
2. [Policy enforcement](Ly_thuyet/02_Policy_Enforcement.md)
3. [Data, secrets, audit](Ly_thuyet/03_Data_Secrets_Audit.md)
4. [Vai trò M3](Vai_tro/M3_Backend_Data.md)
5. Tools: [Python/Paho](Su_dung_tools/01_Python_Paho.md), [FastAPI](Su_dung_tools/02_FastAPI.md), [broker](Su_dung_tools/03_EMQX_Mosquitto.md), [DB/Compose](Su_dung_tools/04_Database_Docker.md).
## Bàn giao đầu tiên
Device registry + policy decision service; API schema/docs; broker decision; schema; allow/deny evidence; logs không chứa secret.