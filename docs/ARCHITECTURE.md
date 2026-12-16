# NEXORA architecture

## Proposed stack
- Next.js App Router + TypeScript.
- PostgreSQL managed through Supabase.
- Supabase Auth (or an equivalent identity provider; choose one before implementing auth).
- Server-only AI provider adapters, OpenAI first with optional alternatives later.
- Zod schemas for validating model inputs and outputs.

## Core domains
Identity: users, organizations, memberships, roles.
Business context: company profile, departments, workflows, data sources.
Intelligence: analysis runs, agent tasks, evidence, recommendations, reports.
Automation: workflow drafts, approvals, execution records, integration credentials.
Governance: audit events, usage ledger, retention and consent metadata.

## Multi-tenancy
Every business-owned record must include organization_id. Enforce access using PostgreSQL Row Level Security, not only UI code. Service-role credentials must never reach the browser. Validate organization membership on every server operation.

## Agent orchestration
Core receives a typed task, selects a specialist role, supplies only authorized context, validates structured output, records provenance and cost, then synthesizes results. Use bounded retries, timeouts, token budgets and maximum orchestration depth. Do not allow unlimited recursive agent spawning.

## Safety and reliability
- Model output is untrusted input; validate before rendering or acting.
- Tools are allowlisted by task and user permission.
- External side effects require explicit confirmation.
- Record provider, model version, prompt version, timestamps, usage and errors.
- Never log secrets or unnecessary personal data.
- Label estimates and expose assumptions.

## Environment
Use .env.local for local secrets. Commit only empty placeholders in .env.example. Rotate any key accidentally committed. Keep provider keys server-side.
