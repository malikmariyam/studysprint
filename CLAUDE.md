# StudySprint

A small flashcard app: create decks, add cards (question on the front, answer on the back),
and study them with Leitner boxes. The PRD and tickets live in this repo (created by
/to-spec and /to-tickets).

## Stack
- Next.js (App Router, TypeScript) + Tailwind
- Supabase Postgres
- Vitest for tests
- Deployed on Vercel
- npm
- No AI and no paid APIs

## Commands
- `npm run dev` – start the app locally
- `npm test` – run tests
- `npm run lint` – lint
- `npm run build` – production build

## Rules
- Work on one ticket at a time. Show a plan and wait for approval before coding.
- Write tests first for all logic. Never delete or weaken a test.
- Read secrets only from `process.env`. Never print or commit `.env` files.
- `SUPABASE_SECRET_KEY` is used only in server code, never in browser code.
- Validate on the server: card front and back are required, max 200 characters.
- Ask before adding any npm package.
- Keep files under about 200 lines.
