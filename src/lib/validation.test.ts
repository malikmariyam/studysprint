import { validateDeck, validateCard } from './validation'

describe('validateDeck', () => {
  it('returns valid for a proper deck name', () => {
    const result = validateDeck('Math Flashcards')
    expect(result.valid).toBe(true)
    expect(result.errors).toEqual([])
  })

  it('returns error for empty deck name', () => {
    const result = validateDeck('')
    expect(result.valid).toBe(false)
    expect(result.errors).toContain('Name is required')
  })

  it('returns error for whitespace-only deck name', () => {
    const result = validateDeck('   ')
    expect(result.valid).toBe(false)
    expect(result.errors).toContain('Name is required')
  })

  it('returns error for deck name over 80 characters', () => {
    const longName = 'a'.repeat(81)
    const result = validateDeck(longName)
    expect(result.valid).toBe(false)
    expect(result.errors).toContain('Name must be 80 characters or less')
  })

  it('accepts deck name with exactly 80 characters', () => {
    const name80 = 'a'.repeat(80)
    const result = validateDeck(name80)
    expect(result.valid).toBe(true)
    expect(result.errors).toEqual([])
  })
})

describe('validateCard', () => {
  it('returns valid for proper card content', () => {
    const result = validateCard('What is 2+2?', '4')
    expect(result.valid).toBe(true)
    expect(result.errors).toEqual([])
  })

  it('returns error for empty front', () => {
    const result = validateCard('', 'Some answer')
    expect(result.valid).toBe(false)
    expect(result.errors).toContain('Front is required')
  })

  it('returns error for empty back', () => {
    const result = validateCard('Some question', '')
    expect(result.valid).toBe(false)
    expect(result.errors).toContain('Back is required')
  })

  it('returns multiple errors when both front and back are empty', () => {
    const result = validateCard('', '')
    expect(result.valid).toBe(false)
    expect(result.errors).toContain('Front is required')
    expect(result.errors).toContain('Back is required')
  })

  it('returns error for front over 200 characters', () => {
    const longFront = 'a'.repeat(201)
    const result = validateCard(longFront, 'Answer')
    expect(result.valid).toBe(false)
    expect(result.errors).toContain('Front must be 200 characters or less')
  })

  it('returns error for back over 200 characters', () => {
    const longBack = 'a'.repeat(201)
    const result = validateCard('Question', longBack)
    expect(result.valid).toBe(false)
    expect(result.errors).toContain('Back must be 200 characters or less')
  })

  it('accepts card with exactly 200 characters on front and back', () => {
    const text200 = 'a'.repeat(200)
    const result = validateCard(text200, text200)
    expect(result.valid).toBe(true)
    expect(result.errors).toEqual([])
  })
})
