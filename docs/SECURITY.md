# UniBank Security & Regulatory Compliance

## Security Controls Implemented
- **Password Hashing**: `bcryptjs` (cost factor 12); plaintext passwords are never stored.
- **Transport & Headers**: `helmet` HTTP security headers, strict CORS, HTTP-only `SameSite=Lax` cookies (`Secure` in production).
- **Rate Limiting**: Global `@nestjs/throttler` protection (120 req/min).
- **Input Validation**: Global `ValidationPipe` with `whitelist: true` and `forbidNonWhitelisted: true`.
- **Webhook Verification**: HMAC-SHA256 signature verification (`verifyHmacSha256`) using constant-time comparison.
- **No Sensitive Banking Secrets**: UniBank never requests or stores bank passwords, ATM PINs, card PINs, or Aadhaar authentication OTPs.

## Indian Regulatory Alignment
- **RBI KYC & Digital Banking**: UniBank does not perform independent Aadhaar KYC or issue accounts; KYC and approval are performed by the participating bank.
- **DPDP Act, 2023 & DPDP Rules, 2025**: Explicit consent records (`ConsentRecord`), Data Principal data export (`/api/v1/users/data-export`), privacy settings UI, and Grievance Officer contact (`grievance@unibank.in`).
- Obtain formal legal and compliance review prior to production launch.
