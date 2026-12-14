# Ticket 3: Study Mode with Leitner Boxes

## Summary
Users can study a deck using the Leitner spaced repetition system. Cards are shown based on their box number, and answering moves them between boxes.

## Dependencies
- Ticket 1 (App skeleton and decks)
- Ticket 2 (Add cards)

## Acceptance Criteria

### Start Study Session
- [ ] Deck detail page has "Study" button
- [ ] Button disabled if deck has no cards
- [ ] Study page shows one card at a time

### Card Display
- [ ] Shows front (question) initially
- [ ] "Show Answer" button reveals the back
- [ ] After revealing, shows "Got it" and "Missed it" buttons
- [ ] Shows progress: "Card X of Y"
- [ ] Shows current box number for the card

### Leitner Logic
- [ ] "Got it" (correct) moves card up one box (max 5)
- [ ] "Missed it" (wrong) sends card back to box 1
- [ ] Cards in box 5 stay in box 5 when answered correctly
- [ ] Cards in lower boxes shown before higher boxes
- [ ] Box changes saved to database immediately

### Session Complete
- [ ] After all cards reviewed, show completion message
- [ ] Show summary: "You reviewed X cards"
- [ ] "Back to Deck" button returns to deck detail

## Technical Notes

### Leitner Pure Functions

```typescript
// Get next box after answering
function getNextBox(currentBox: number, isCorrect: boolean): number {
  if (!isCorrect) return 1;
  return Math.min(currentBox + 1, 5);
}

// Get next card to study (lowest box first)
function getNextCard(cards: Card[]): Card | null {
  if (cards.length === 0) return null;
  return cards.sort((a, b) => a.box - b.box)[0];
}
```

### API Routes / Server Actions
- `getStudyCards(deckId: string)` - returns cards sorted by box (lowest first)
- `updateCardBox(cardId: string, isCorrect: boolean)` - updates card box based on answer

### Tests Required
- `getNextBox`: correct answer moves up (box 2 → 3)
- `getNextBox`: correct at box 5 stays at 5
- `getNextBox`: wrong answer goes to box 1 (from any box)
- `getNextCard`: returns lowest box card first
- `getNextCard`: returns null for empty array

## Files to Create/Update
- `src/app/decks/[id]/study/page.tsx` - study mode UI
- `src/lib/leitner.ts` - Leitner box logic
- `src/lib/leitner.test.ts` - Leitner tests
- `src/lib/actions/cards.ts` - add updateCardBox action
