# Forma

A Next.js fitness workspace for user-scoped InBody reports and Gemini-powered guidance.

## Getting started

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`. Set MongoDB URI and a random session secret of at least 32 characters.
3. Add `GEMINI_API_KEY` to `.env.local` (optionally set `GEMINI_MODEL`).
4. Run `npm run dev` and visit http://localhost:3000.

## Data and endpoints

MongoDB collections: `users` (credentials and profile), `reports` (owner, private file data, confirmed measurements and analysis), `plans` (owner, type and previously saved content), and `workoutsessions` (owner and exercise logs). Each has timestamps; report and plan queries are scoped to the authenticated user.

- `POST /api/auth/register`, `/login`, `/logout`: account and session actions.
- `GET /api/data/overview`: current user's profile, reports, plans and recent sessions.
- `GET /api/data/document?id=...`: owner-checked, private file response.
- `POST /api/data/profile`: save profile.
- `POST /api/data/upload`: multipart `file`; validates size, MIME and signature, stores in MongoDB, with optional Gemini extraction.
- `POST /api/data/manual`: create a report for manual measurement entry.
- `POST /api/data/confirm`: save reviewed measurements (`id`, `measurements`).
- `POST /api/data/generate`: generate analysis, diet, workout, progress or chat guidance with Gemini.
- `POST /api/data/session`: save a workout log.

Review all extracted values; blank measurements remain blank. AI requests send relevant report and profile data to Google; extraction is optional. Gemini responses are validated with Zod.

## Current limitations

Gemini extraction may fail or miss values; manual entry is available. The in-memory AI request limiter is per server process and is not suitable for multi-instance deployments. Password reset, distributed rate limiting, granular structured meal/exercise schemas, exercise substitutions and visual demonstrations, report editing after confirmation, and production security hardening are not yet implemented. Do not deploy for real health data until these gaps, account recovery, CSRF and abuse protections, encryption, retention, accessibility and security review are addressed.
