'use server'

import { getSupabase, Card } from '../supabase'
import { validateCard } from '../validation'
import { getNextBox } from '../leitner'
import { revalidatePath } from 'next/cache'

export interface ActionResult<T = void> {
  success: boolean
  data?: T
  errors?: string[]
}

/**
 * Create a new card in a deck
 */
export async function createCard(
  deckId: string,
  front: string,
  back: string
): Promise<ActionResult<Card>> {
  // Validate input
  const validation = validateCard(front, back)
  if (!validation.valid) {
    return { success: false, errors: validation.errors }
  }

  // Insert into database (new cards start in box 1)
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('cards')
    .insert({
      deck_id: deckId,
      front: front.trim(),
      back: back.trim(),
      box: 1,
    })
    .select()
    .single()

  if (error) {
    console.error('Error creating card:', error)
    return { success: false, errors: ['Failed to create card. Please try again.'] }
  }

  // Revalidate the deck page to show new card
  revalidatePath(`/decks/${deckId}`)

  return { success: true, data }
}

/**
 * Get all cards in a deck
 */
export async function getCards(deckId: string): Promise<Card[]> {
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('cards')
    .select('*')
    .eq('deck_id', deckId)
    .order('created_at', { ascending: true })

  if (error) {
    console.error('Error fetching cards:', error)
    return []
  }

  return data || []
}

/**
 * Get cards for studying, sorted by box (lowest first)
 */
export async function getStudyCards(deckId: string): Promise<Card[]> {
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('cards')
    .select('*')
    .eq('deck_id', deckId)
    .order('box', { ascending: true })
    .order('created_at', { ascending: true })

  if (error) {
    console.error('Error fetching study cards:', error)
    return []
  }

  return data || []
}

/**
 * Update a card's box based on whether the answer was correct
 */
export async function updateCardBox(
  cardId: string,
  currentBox: number,
  isCorrect: boolean
): Promise<ActionResult> {
  const newBox = getNextBox(currentBox, isCorrect)

  const supabase = getSupabase()
  const { error } = await supabase
    .from('cards')
    .update({ box: newBox })
    .eq('id', cardId)

  if (error) {
    console.error('Error updating card box:', error)
    return { success: false, errors: ['Failed to update card. Please try again.'] }
  }

  return { success: true }
}
