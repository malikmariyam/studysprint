import { getNextBox, getNextCard, sortCardsForStudy, Card } from './leitner'

describe('getNextBox', () => {
  it('moves card from box 2 to box 3 when answered correctly', () => {
    const result = getNextBox(2, true)
    expect(result).toBe(3)
  })

  it('moves card from box 1 to box 2 when answered correctly', () => {
    const result = getNextBox(1, true)
    expect(result).toBe(2)
  })

  it('moves card from box 4 to box 5 when answered correctly', () => {
    const result = getNextBox(4, true)
    expect(result).toBe(5)
  })

  it('keeps card in box 5 when answered correctly (max box)', () => {
    const result = getNextBox(5, true)
    expect(result).toBe(5)
  })

  it('sends card back to box 1 when answered wrong from box 4', () => {
    const result = getNextBox(4, false)
    expect(result).toBe(1)
  })

  it('sends card back to box 1 when answered wrong from box 2', () => {
    const result = getNextBox(2, false)
    expect(result).toBe(1)
  })

  it('sends card back to box 1 when answered wrong from box 5', () => {
    const result = getNextBox(5, false)
    expect(result).toBe(1)
  })

  it('keeps card in box 1 when answered wrong from box 1', () => {
    const result = getNextBox(1, false)
    expect(result).toBe(1)
  })
})

describe('getNextCard', () => {
  const makeCard = (id: string, box: number, createdAt: string): Card => ({
    id,
    deck_id: 'deck-1',
    front: `Question ${id}`,
    back: `Answer ${id}`,
    box,
    created_at: createdAt,
  })

  it('returns null for empty array', () => {
    const result = getNextCard([])
    expect(result).toBeNull()
  })

  it('returns the only card when there is one card', () => {
    const card = makeCard('1', 3, '2024-01-01T00:00:00Z')
    const result = getNextCard([card])
    expect(result).toEqual(card)
  })

  it('returns the card with lowest box number', () => {
    const cards = [
      makeCard('1', 3, '2024-01-01T00:00:00Z'),
      makeCard('2', 1, '2024-01-02T00:00:00Z'),
      makeCard('3', 2, '2024-01-03T00:00:00Z'),
    ]
    const result = getNextCard(cards)
    expect(result?.id).toBe('2') // Box 1 card
  })

  it('returns older card when boxes are equal', () => {
    const cards = [
      makeCard('1', 2, '2024-01-03T00:00:00Z'), // newer
      makeCard('2', 2, '2024-01-01T00:00:00Z'), // older
      makeCard('3', 2, '2024-01-02T00:00:00Z'),
    ]
    const result = getNextCard(cards)
    expect(result?.id).toBe('2') // Oldest card in box 2
  })

  it('prioritizes lower box over older date', () => {
    const cards = [
      makeCard('1', 3, '2024-01-01T00:00:00Z'), // older but higher box
      makeCard('2', 1, '2024-01-15T00:00:00Z'), // newer but lower box
    ]
    const result = getNextCard(cards)
    expect(result?.id).toBe('2') // Lower box wins
  })
})

describe('sortCardsForStudy', () => {
  const makeCard = (id: string, box: number, createdAt: string): Card => ({
    id,
    deck_id: 'deck-1',
    front: `Question ${id}`,
    back: `Answer ${id}`,
    box,
    created_at: createdAt,
  })

  it('sorts cards by box ascending', () => {
    const cards = [
      makeCard('1', 3, '2024-01-01T00:00:00Z'),
      makeCard('2', 1, '2024-01-01T00:00:00Z'),
      makeCard('3', 2, '2024-01-01T00:00:00Z'),
    ]
    const sorted = sortCardsForStudy(cards)
    expect(sorted.map(c => c.box)).toEqual([1, 2, 3])
  })

  it('does not mutate original array', () => {
    const cards = [
      makeCard('1', 3, '2024-01-01T00:00:00Z'),
      makeCard('2', 1, '2024-01-01T00:00:00Z'),
    ]
    sortCardsForStudy(cards)
    expect(cards[0].box).toBe(3) // Original unchanged
  })
})
