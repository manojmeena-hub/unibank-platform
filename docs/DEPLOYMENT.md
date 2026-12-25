# UniBank Deployment & Environment Guide

## Environments
- **Development**: Local PostgreSQL (`docker compose up -d`), `NODE_ENV=development`, `BANK_INTEGRATION_MODE=DEMO`.
- **Staging**: Managed PostgreSQL, HTTPS reverse proxy, `NODE_ENV=staging`, sandbox bank credentials via secret manager.
- **Production**: Managed PostgreSQL with automated backups, `NODE_ENV=production`, strict `CORS_ORIGIN`, strong rotated `JWT_SECRET` / `REFRESH_TOKEN_SECRET` / `COOKIE_SECRET`, and legal/compliance sign-off before enabling any live bank integration.

## Database Migrations
```bash
npx prisma migrate deploy --schema=apps/api/prisma/schema.prisma
```
