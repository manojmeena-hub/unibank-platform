# UniBank Architecture & Future Android Readiness

## Modular Monolith Design

UniBank uses a clean, API-first modular monolith in NestJS (`apps/api`):
- `/api/v1/auth` — Registration, OTP verification, email/password login, password recovery, session management.
- `/api/v1/users` — Profile, saved banks, DPDP consent history & data export.
- `/api/v1/banks` — 26-bank Indian directory (Public Sector, Private Sector, Small Finance).
- `/api/v1/products` — Savings accounts, minimum opening vs. average balance, charges, eligibility check.
- `/api/v1/compare` — Up to 4 accounts comparison engine & saved comparisons.
- `/api/v1/applications` — 8-step onboarding workflow, status tracking, events, consent records.
- `/api/v1/assistant` — Grounded AI Banking Assistant with source attribution and verification dates.
- `/api/v1/integrations` & `/api/v1/webhooks` — Modular `BankAdapter` interface, `DemoBankAdapter`, idempotency, retries, and HMAC webhook verification.
- `/api/v1/admin` — Role-based protected admin portal (`SUPER_ADMIN`, `OPERATIONS_ADMIN`, `SUPPORT_AGENT`, `INTEGRATION_MANAGER`, `READ_ONLY_ANALYST`) with MFA.

## Future Android Application (Kotlin + Jetpack Compose + Material 3)

The Android client will consume the exact same `/api/v1/*` REST APIs documented at `/api/docs`:
- Use Retrofit / Ktor with Bearer JWT authentication (`Authorization: Bearer <token>`).
- Reuse `/api/v1/banks`, `/api/v1/products`, `/api/v1/compare`, `/api/v1/applications`, `/api/v1/notifications`, and `/api/v1/assistant/ask` directly with zero duplicated business logic.
