# UniBank — One Platform. Multiple Banks.

UniBank is a responsive Indian fintech platform that helps eligible Indian residents discover, compare, and initiate savings account applications across participating Indian banks from one simple platform.

> **Important Regulatory Notice:** UniBank is not a bank and does not independently issue bank accounts. Actual KYC, verification, approval, and account issuance are performed solely by the respective participating bank or authorized regulated entity. Until a bank officially authorizes live integration, onboarding runs in **DEMO MODE**.

## Architecture

- **Frontend (`apps/web`)**: Next.js 15 (App Router), React, TypeScript, Tailwind CSS.
- **Backend (`apps/api`)**: NestJS modular monolith, REST APIs (`/api/v1/*`), OpenAPI/Swagger (`/api/docs`).
- **Database**: PostgreSQL 16 + Prisma ORM (`apps/api/prisma/schema.prisma`).
- **Future Android App**: API-first architecture ready for Kotlin + Jetpack Compose + Material 3 using the exact same `/api/v1/*` endpoints.

## Quick Start

1. **Copy environment variables**:
   ```bash
   cp .env.example .env
   cp .env.example apps/api/.env
   ```
2. **Start PostgreSQL**:
   ```bash
   docker compose up -d
   ```
3. **Install dependencies & generate Prisma client**:
   ```bash
   npm install
   npm run prisma:generate
   ```
4. **Run database migrations & seed 26 Indian banks**:
   ```bash
   npm run prisma:migrate
   npm run prisma:seed
   ```
5. **Start Backend & Frontend**:
   ```bash
   npm run dev:api
   npm run dev:web
   ```
   - Website: `http://localhost:3000`
   - API: `http://localhost:4000/api/v1`
   - OpenAPI Docs: `http://localhost:4000/api/docs`

## Demo Credentials (Development Only)

- **Customer**: `rahul.sharma@example.in` / `Customer@2026!`
- **Admin**: `admin@unibank.in` / `UniBankAdmin@2026!` (MFA code is shown in dev preview)

## Documentation

- [Architecture & Android Readiness](docs/ARCHITECTURE.md)
- [Deployment & Environment Guide](docs/DEPLOYMENT.md)
- [Security & Compliance (RBI / DPDP Act 2023)](docs/SECURITY.md)
