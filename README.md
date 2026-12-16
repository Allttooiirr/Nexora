# NEXORA

Business intelligence workspace for SMBs.

## Implemented foundation
- Dedicated routes: overview, agents, analytics, automation, AI workspace, reports, company profile and settings.
- Supabase Auth email/password sign-up and sign-in integration.
- Middleware protection for /app routes when Supabase environment variables are configured.
- Initial PostgreSQL schema at supabase/schema.sql.

## Local setup
1. Install Node.js 20.9+.
2. Run npm install.
3. Copy .env.example to .env.local and fill Supabase project URL and anon/publishable key.
4. Run npm run dev.
5. Run supabase/schema.sql in Supabase SQL Editor before adding persistent business data.

AI execution, organization bootstrap and persisted company profiles are not implemented yet. Review RLS policies and Auth redirect settings before production deployment.
