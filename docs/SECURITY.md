# Security and demo authentication

## Account model
Use Supabase Auth with email/password internally. Supabase does not natively authenticate arbitrary enrollment numbers as password identifiers. In local demo, derive a deterministic synthetic internal email from validated enrollment ID using a reserved example domain (e.g. `demo-s1-01@students.example.com`); seed actual Supabase users and matching profiles on the server. Student-facing login accepts enrollment number + password; server converts using the same normalization rule. Staff use synthetic email + password. Keep generic login failures to reduce enumeration. No public registration, real email delivery or actual student recovery in this demo. Local seed requires developer-supplied secret via env; never store passwords in JSON, Git or logs. Only create auto-confirmed fictional accounts in isolated dev; verify auth configuration before seeding.

## Access matrix
| Resource/action | Coordinator | Teacher | Student |
|---|---|---|---|
| Academic profiles and setup | manage | assigned roster minimal fields | own profile |
| Timetable | manage | assigned offerings | enrolled offerings |
| Create/close/finalize session | no | assigned offering only | no |
| QR token display | no | assigned active session only | scan token |
| Mark records | no direct edit | assigned active/closed session | self valid scan only |
| Finalized correction | approve/reject only | request for assigned offering | no |
| Reports | department | assigned offerings | own only |
| Audit logs | authorized read | own relevant correction history | no |

RLS policies must enforce role, active profile and resource ownership; no policy trusting client role strings. Restrict authenticated direct writes to attendance/audit tables; use controlled transactional functions. No access for anonymous users except login assets. Secure session cookies, CSRF/origin checks as appropriate for cookie-authenticated mutations, strict validation, generic auth errors, no secrets in client bundle. Rate-limit login and scan endpoints; local demo can use modest documented limit, avoid blocking legitimate class bursts. Never return raw token or roster data to unrelated users.

## QR
Signed token (HMAC or equivalent maintained library), scoped to attendance session and expiry, nonce and purpose. Do not put student identity or credentials in QR. Server-only secret, verify signature/expiry with trusted clock. Check current session state and roster even if token valid. Avoid writing full QR payloads to logs. Closing must invalidate all challenges by state check.

## Data and operations
Use only fixture records. No live institutional secrets, no deployment or remote migration without approval. Use local database backup/seed repeatability; document how to reset dev data without touching other environments. Audit logs append-only to ordinary app roles. Never hide security failures with demo fallback. Before any real deployment, separate approval and privacy/identity policies would be required; they are outside this build.
