# StudySprint 📚

A flashcard app with Leitner spaced repetition system. Create decks, add cards, and study smarter!

## Features

- **Create Decks** - Organize flashcards by subject
- **Add Cards** - Question on front, answer on back (max 200 chars)
- **Leitner Boxes** - 5-box spaced repetition system
  - Correct answer → Card moves up one box
  - Wrong answer → Card goes back to Box 1
  - Lower boxes shown first (focus on what you need to learn)

## Tech Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS
- Supabase Postgres
- Jest for testing
- Deployed on Vercel

## Getting Started

1. Clone the repo
2. Install dependencies: `npm install`
3. Create `.env.local` with your Supabase keys:
   ```
   SUPABASE_URL=your_project_url
   SUPABASE_SECRET_KEY=your_secret_key
   ```
4. Run development server: `npm run dev`
5. Open http://localhost:3000

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm test` | Run tests |
| `npm run build` | Production build |
| `npm run lint` | Lint code |

## Tests

27 tests covering:
- Leitner box logic (correct/wrong answers, box limits)
- Card validation (required fields, character limits)
- Deck validation

Run tests: `npm test`
