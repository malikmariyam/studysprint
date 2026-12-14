# StudySprint - Product Requirements Document

## Problem Statement

Students and learners struggle to retain information from their study materials. Traditional re-reading is inefficient and doesn't leverage how memory actually works. StudySprint solves this by providing a simple flashcard app that uses the Leitner spaced repetition system, helping users focus on cards they find difficult while gradually reducing review frequency for cards they've mastered.

## Target Users

- Students preparing for exams
- Language learners memorizing vocabulary
- Anyone who needs to memorize facts, definitions, or concepts

## User Stories

1. **As a student**, I can create a new deck so that I can organize my flashcards by subject.
2. **As a student**, I can see all my decks so that I can choose which subject to study.
3. **As a student**, I can add a card to a deck with a question (front) and answer (back) so that I can build my study material.
4. **As a student**, I can study a deck and see one card at a time so that I can test my knowledge.
5. **As a student**, I can reveal the answer after thinking about the question so that I can check if I was right.
6. **As a student**, I can mark a card as "Got it" or "Missed it" so that the system knows how well I know each card.
7. **As a student**, I can see cards I struggle with more often so that I can focus on what I need to learn.

## Acceptance Criteria

### Deck Management
- [ ] User can create a deck by entering a name (1-80 characters)
- [ ] Creating a deck with an empty name shows error: "Name is required"
- [ ] Creating a deck with a name over 80 characters shows error: "Name must be 80 characters or less"
- [ ] User can see a list of all decks with their names
- [ ] Each deck shows how many cards it contains

### Card Management
- [ ] User can add a card to a deck with front (question) and back (answer)
- [ ] Card front is required, max 200 characters
- [ ] Card back is required, max 200 characters
- [ ] Saving a card with an empty front shows error: "Front is required"
- [ ] Saving a card with an empty back shows error: "Back is required"
- [ ] Saving a card with front over 200 characters shows error: "Front must be 200 characters or less"
- [ ] Saving a card with back over 200 characters shows error: "Back must be 200 characters or less"
- [ ] User can see all cards in a deck

### Study Mode
- [ ] User can start studying a deck
- [ ] Cards are shown one at a time, front first
- [ ] User can tap/click to reveal the answer (back)
- [ ] After seeing the answer, user can mark "Got it" (correct) or "Missed it" (wrong)
- [ ] Correct answer moves card up one box (max box 5)
- [ ] Wrong answer sends card back to box 1
- [ ] Cards in lower boxes appear before cards in higher boxes
- [ ] Study session shows progress (e.g., "Card 3 of 10")
- [ ] When all cards are reviewed, show completion message

## Leitner Box System (Exact Rules)

The system uses 5 boxes to implement spaced repetition:

| Box | Meaning |
|-----|---------|
| 1 | New or difficult cards (shown most often) |
| 2 | Slightly familiar |
| 3 | Moderately familiar |
| 4 | Well known |
| 5 | Mastered (shown least often) |

### Rules

1. **New cards** start in Box 1
2. **Correct answer**: Card moves up one box (Box 1 → 2 → 3 → 4 → 5)
3. **Wrong answer**: Card goes back to Box 1, regardless of current box
4. **Maximum box**: Cards in Box 5 that are answered correctly stay in Box 5
5. **Study order**: When studying, cards from lower boxes are shown first (Box 1 before Box 2, etc.)
6. **Within a box**: Cards are shown in the order they were last reviewed (oldest first)

## Data Model

### Table: `decks`

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | Primary key, auto-generated |
| name | TEXT | Not null, 1-80 characters |
| created_at | TIMESTAMPTZ | Default: now() |

### Table: `cards`

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | Primary key, auto-generated |
| deck_id | UUID | Foreign key → decks.id, on delete cascade |
| front | TEXT | Not null, 1-200 characters |
| back | TEXT | Not null, 1-200 characters |
| box | INTEGER | Not null, default 1, range 1-5 |
| created_at | TIMESTAMPTZ | Default: now() |

## Out of Scope

The following features are explicitly NOT included in this MVP:

- **Authentication/Login**: No user accounts, the app works locally for anyone
- **Multiple users**: No sharing decks between users
- **Edit/Delete decks**: Users can only create decks (delete is a stretch goal)
- **Edit/Delete cards**: Users can only add cards
- **Images or rich text**: Cards are plain text only
- **Import/Export**: No CSV, Anki, or other format support
- **Statistics/Analytics**: No charts, streaks, or progress tracking
- **Reminders/Notifications**: No push notifications or email reminders
- **AI features**: No auto-generation of cards or hints
- **Paid features**: No premium tier or payments
- **Mobile app**: Web only (but responsive design)

## Technical Constraints

- **Stack**: Next.js (App Router), TypeScript, Tailwind CSS
- **Database**: Supabase Postgres with Row Level Security
- **Hosting**: Vercel
- **Testing**: Vitest
- **Package Manager**: npm
- **No paid APIs**: All services use free tiers

## Test Seams

The following pure functions should be tested in isolation:

### 1. `getNextBox(currentBox: number, isCorrect: boolean): number`
Returns the new box number after answering a card.
- Correct: currentBox + 1 (max 5)
- Wrong: always returns 1

### 2. `getNextCard(cards: Card[]): Card | null`
Returns the next card to study based on Leitner rules.
- Prioritizes lower box numbers
- Returns null if no cards

### 3. `validateCard(front: string, back: string): { valid: boolean, errors: string[] }`
Validates card input and returns any errors.
- Front required, max 200 chars
- Back required, max 200 chars

### 4. `validateDeck(name: string): { valid: boolean, errors: string[] }`
Validates deck input and returns any errors.
- Name required, max 80 chars
