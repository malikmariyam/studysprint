/**
 * Leitner Box System Logic
 *
 * The Leitner system uses 5 boxes for spaced repetition:
 * - Box 1: New or difficult cards (shown most often)
 * - Box 2-4: Progressive levels of familiarity
 * - Box 5: Mastered cards (shown least often)
 *
 * Rules:
 * - Correct answer: Move card up one box (max 5)
 * - Wrong answer: Move card back to box 1
 * - Study order: Lower boxes first
 */

export interface Card {
  id: string
  deck_id: string
  front: string
  back: string
  box: number
  created_at: string
}

/**
 * Calculate the next box number based on whether the answer was correct
 * @param currentBox - The current box (1-5)
 * @param isCorrect - Whether the user answered correctly
 * @returns The new box number (1-5)
 */
export function getNextBox(currentBox: number, isCorrect: boolean): number {
  // Wrong answer always goes back to box 1
  if (!isCorrect) {
    return 1
  }

  // Correct answer moves up one box, max 5
  return Math.min(currentBox + 1, 5)
}

/**
 * Get the next card to study from a list of cards
 * Cards in lower boxes are prioritized (shown first)
 * @param cards - Array of cards to study
 * @returns The next card to study, or null if no cards
 */
export function getNextCard(cards: Card[]): Card | null {
  if (cards.length === 0) {
    return null
  }

  // Sort by box (ascending) - lower boxes first
  // Then by created_at (ascending) - older cards first within same box
  const sorted = [...cards].sort((a, b) => {
    if (a.box !== b.box) {
      return a.box - b.box
    }
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  })

  return sorted[0]
}

/**
 * Sort cards for study session (lower boxes first)
 * @param cards - Array of cards to sort
 * @returns Sorted array of cards
 */
export function sortCardsForStudy(cards: Card[]): Card[] {
  return [...cards].sort((a, b) => {
    if (a.box !== b.box) {
      return a.box - b.box
    }
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  })
}
