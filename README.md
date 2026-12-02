# Social Growth Platform

Independent SaaS marketplace for compliant social media marketing services, campaigns, reseller operations and provider fulfilment.

This repository is separate from the Instagram Campaign Manager: separate codebase, database, credentials, storage, deployment and environment configuration.

## Stack
- FastAPI / Python 3.12
- React / TypeScript / Vite
- PostgreSQL / SQLAlchemy
- Redis (background jobs staged)
- Docker Compose for local dependencies

## Layout
- `backend/` API and tests
- `frontend/` web application
- `docs/` architecture, security and roadmap

## Local setup
1. Copy `.env.example` to `.env` and replace development secrets.
2. Start dependencies: `docker compose up -d db redis`
3. API: `cd backend && python -m venv .venv && pip install -e '.[dev]' && uvicorn app.main:app --reload`
4. Web: `cd frontend && npm install && npm run dev`

API docs: `http://localhost:8000/docs` in development.

## Current status
Foundation milestone only: health API, configuration, role enum, frontend shell, Docker dependencies and test/CI setup. Authentication, full RBAC, order/payment processing, provider/reseller workflows, Meta integrations and production deployment are not yet implemented.

## Safety
Automation is intended for legitimate marketing operations: approved publishing, scheduling, campaign coordination, analytics and reporting. This product will not generate fake accounts, fake followers, fake likes or unauthorized engagement. Services must be permission-based, transparent and compliant with platform rules.

## Security
Never commit `.env`, credentials, API tokens, database dumps or customer data. Use separate production credentials, private storage, server-side tenant authorization and auditable financial ledgers. See `docs/SECURITY.md`.

License: all rights reserved until a license is selected.
