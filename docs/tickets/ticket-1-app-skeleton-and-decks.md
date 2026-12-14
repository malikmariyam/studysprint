# Ticket 1: App Skeleton + Create and List Decks

## Summary
Set up the Next.js app with Tailwind CSS and create the deck management feature. Users can create a new deck and see all their decks.

## Dependencies
None - this is the first ticket.

## Acceptance Criteria

### Setup
- [ ] Next.js app with App Router and TypeScript
- [ ] Tailwind CSS configured
- [ ] Supabase client configured (server-side only with secret key)
- [ ] Vitest configured for testing

### Create Deck
- [ ] Form to enter deck name
- [ ] "Create Deck" button saves to Supabase
- [ ] Validation: name required (1-80 characters)
- [ ] Error shown if name is empty: "Name is required"
- [ ] Error shown if name > 80 chars: "Name must be 80 characters or less"
- [ ] Success redirects to deck list

### List Decks
- [ ] Home page shows all decks
- [ ] Each deck shows its name
- [ ] Each deck shows card count
- [ ] Each deck links to its detail page
- [ ] Empty state shown if no decks: "No decks yet. Create one!"

## Technical Notes

### Database
Uses the `decks` table in Supabase:
```sql
create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz default now()
);
alter table decks enable row level security;
```

### API Routes / Server Actions
- `createDeck(name: string)` - validates and creates deck
- `getDecks()` - returns all decks with card counts

### Tests Required
- Deck name validation (empty, valid, too long)

## Files to Create
- `src/app/page.tsx` - home page with deck list
- `src/app/decks/new/page.tsx` - create deck form
- `src/app/decks/[id]/page.tsx` - deck detail page
- `src/lib/supabase.ts` - Supabase client
- `src/lib/actions/decks.ts` - server actions for decks
- `src/lib/validation.ts` - validation functions
- `src/lib/validation.test.ts` - validation tests
