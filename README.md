# NEXORA

**The Intelligence Behind Business.**

NEXORA is an AI-powered business intelligence and transformation workspace for small and medium-sized businesses. The product direction is business-first: understand operations, identify opportunities, and turn approved recommendations into measurable improvements.

## Current repository status
The initial Next.js application foundation and responsive dark workspace preview are committed. The current interface is a frontend preview: authentication, database persistence, AI execution, and integrations are intentionally not connected yet. Do not treat preview metrics as real business data.

## Stack
- Next.js App Router + React + TypeScript
- Tailwind CSS
- Lucide icons
- Planned: PostgreSQL via Supabase, Supabase Auth, server-side AI provider adapters

## Run locally
1. Install Node.js 20.9 or later.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

No API keys are required for the current UI preview.

## Next implementation milestones
1. Establish database schema and Row Level Security for organizations and memberships.
2. Add authentication and protected workspace routes.
3. Implement company onboarding and profile persistence.
4. Add a provider-agnostic server-side AI layer with validated structured outputs.
5. Implement bounded specialist-agent orchestration, report history, audit events, and usage limits.
6. Add integrations only behind explicit user approval.

## Security
Copy `.env.example` to `.env.local` when integrations are introduced. Never commit credentials. Keep service-role and AI provider keys on the server. Enforce tenant isolation in PostgreSQL using RLS; UI filtering alone is not security.

See `docs/PRODUCT.md` and `docs/ARCHITECTURE.md` for product scope and engineering principles.
