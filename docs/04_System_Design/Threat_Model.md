# Threat model — CellGuard lab prototype

## Scope and trust boundaries

**In scope:** Next.js Route Handler/controller, TypeScript Lab/policy, MQTT.js simulator, local Aedes broker, SQLite, dashboard, lab operator, synthetic events.
**Out of scope:** carrier core, production PLC/SCADA, factory network, real subscriber identifiers, unauthorized RF activity.

~~~mermaid
flowchart LR
  A[Lab device identity] -->|MQTT| B[Broker PEP]
  B -->|Aedes hooks gọi policy trong process| C[Lab/policy TypeScript]
  C --> D[(Registry / Policy / Audit)]
  E[Local lab operator] -->|Next.js local API| C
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
| T05 | Policy logic/DB unavailable | Loss of availability or wrong decision | Error handling/local-only guard; outage behavior not fully verified | S7 |
| T06 | Broad wildcard or allow-all ACL | Privilege expansion | Validate templates; remove broad fallback | Config review |
| T07 | Cache/established subscription survives revoke | Stale access | TTL, clear cache/session/disconnect, test | S8 |
| T08 | Local operator changes policy without strong identity | Accountability gap | Before/after audit exists; actor is placeholder `local-operator`, no authenticated account | S6 |
| T09 | Secret leaks from logs/repo | Credential reuse | Env/secret handling, scrub, review | Manual |
| T10 | Participant/company details exposed | Privacy/IP harm | Consent, anonymization, restricted notes | Evidence review |
| T11 | False positive blocks OT | Availability/safety impact | Lab only, human approval, no production control | Scope guard |
| T12 | Vendor/source claim overstated | Invalid conclusion | Source type labels and claim audit | Evidence register |

NIST SP 800-82 Rev.3 informs OT boundary [R06]; ZTA/IoT framing uses [R02, R04]. ATT&CK ICS organizes scenarios but does not prove vulnerability [R09].

The current middleware checks loopback host/origin and a lab header; it is not administrator authentication. Do not expose the demo beyond the trusted local machine. Detailed stack/flow: [current architecture](../03_System_Architecture/Current_Architecture.md).

## Assumptions

- Lab credentials are fake and unique per device.
- Management API is local and not exposed to untrusted networks.
- Participants do not share production secrets.
- Broker/version/config is recorded.
- If an assumption fails, stop the affected test and revise scope.
