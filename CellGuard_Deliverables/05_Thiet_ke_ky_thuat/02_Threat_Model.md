# Threat model — CellGuard lab prototype

## Scope and trust boundaries

**In scope:** simulator, local MQTT broker, FastAPI registry/policy API, SQLite, dashboard, lab operator, synthetic events.  
**Out of scope:** carrier core, production PLC/SCADA, factory network, real subscriber identifiers, unauthorized RF activity.

~~~mermaid
flowchart LR
  A[Lab device identity] -->|MQTT| B[Broker PEP]
  B -->|HTTP authn/authz| C[CellGuard API]
  C --> D[(Registry / Policy / Audit)]
  E[Admin user] -->|Admin API| C
  F[Behavior monitor] --> D
  G[5G/IP transport] -. only if authorized .-> A
~~~

## Assets

| Asset | Confidentiality | Integrity | Availability |
|---|---|---|---|
| Device lab credentials | High | High | Medium |
| Registry/device state | Medium | High | High |
| Policy and broker config | Medium | High | High |
| Decision/audit logs | Medium | High | Medium |
| Participant notes | High | High | Low/medium |
| Synthetic data | Low | Medium | Low |
| Carrier/OT systems | Out of scope | Out of scope | Out of scope |

## Threat scenarios and controls

| ID | Threat | Impact | Control | Evidence |
|---|---|---|---|---|
| T01 | Unknown client connects | Unauthorized session | Identity lookup; deny unknown | S1 |
| T02 | Revoked credential reused | Access after offboarding | Check active status; session handling | S2 |
| T03 | Valid client uses forbidden topic | Data exposure/wrong command path | Per-device action/topic policy | S3 |
| T04 | Buggy/compromised client sends abnormal rate | Load/noisy alert | Threshold rule; lab-only enforcement | S4 |
| T05 | Policy backend unavailable | Fail-open or loss of availability | Version-specific failure config + test | S7 |
| T06 | Broad wildcard or allow-all ACL | Privilege expansion | Validate templates; remove broad fallback | Config review |
| T07 | Cache/established subscription survives revoke | Stale access | TTL, clear cache/session/disconnect, test | S8 |
| T08 | Admin changes policy without trace | Accountability gap | Authenticated admin + before/after audit | S6 |
| T09 | Secret leaks from logs/repo | Credential reuse | Env/secret handling, scrub, review | Manual |
| T10 | Participant/company details exposed | Privacy/IP harm | Consent, anonymization, restricted notes | Evidence review |
| T11 | False positive blocks OT | Availability/safety impact | Lab only, human approval, no production control | Scope guard |
| T12 | Vendor/source claim overstated | Invalid conclusion | Source type labels and claim audit | Evidence register |

NIST SP 800-82 Rev.3 informs OT boundary [R06]; ZTA/IoT framing uses [R02, R04]. ATT&CK ICS organizes scenarios but does not prove vulnerability [R09].

## Assumptions

- Lab credentials are fake and unique per device.
- Management API is local and not exposed to untrusted networks.
- Participants do not share production secrets.
- Broker/version/config is recorded.
- If an assumption fails, stop the affected test and revise scope.