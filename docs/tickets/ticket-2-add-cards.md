# Ticket 2: Add Cards to a Deck

## Summary
Users can add flashcards to a deck. Each card has a front (question) and back (answer) with validation.

## Dependencies
- Ticket 1 (App skeleton and decks)

## Acceptance Criteria

### Add Card Form
- [ ] Deck detail page has "Add Card" button
- [ ] Form with front (question) and back (answer) text areas
- [ ] "Save Card" button saves to Supabase
- [ ] New cards start in Box 1

### Validation
- [ ] Front is required (1-200 characters)
- [ ] Back is required (1-200 characters)
- [ ] Error shown if front is empty: "Front is required"
- [ ] Error shown if back is empty: "Back is required"
- [ ] Error shown if front > 200 chars: "Front must be 200 characters or less"
- [ ] Error shown if back > 200 chars: "Back must be 200 characters or less"

### Card List
- [ ] Deck detail page shows all cards in the deck
- [ ] Each card shows front text (truncated if long)
- [ ] Each card shows current box number
- [ ] Empty state: "No cards yet. Add your first card!"

## Technical Notes

### Database
Uses the `cards` table in Supabase:
```sql
create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz default now()
);
alter table cards enable row level security;
```

### API Routes / Server Actions
- `createCard(deckId: string, front: string, back: string)` - validates and creates card
- `getCards(deckId: string)` - returns all cards in a deck

### Tests Required
- Card front validation (empty, valid, too long)
- Card back validation (empty, valid, too long)
- Combined validation (both fields)

## Files to Create/Update
- `src/app/decks/[id]/page.tsx` - update with card list
- `src/app/decks/[id]/cards/new/page.tsx` - add card form
- `src/lib/actions/cards.ts` - server actions for cards
- `src/lib/validation.ts` - add card validation
- `src/lib/validation.test.ts` - add card validation tests
