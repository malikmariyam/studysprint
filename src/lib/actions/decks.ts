'use server'

import { getSupabase, Deck, DeckWithCount } from '../supabase'
import { validateDeck } from '../validation'
import { revalidatePath } from 'next/cache'

export interface ActionResult<T = void> {
  success: boolean
  data?: T
  errors?: string[]
}

/**
 * Create a new deck
 */
export async function createDeck(name: string): Promise<ActionResult<Deck>> {
  // Validate input
  const validation = validateDeck(name)
  if (!validation.valid) {
    return { success: false, errors: validation.errors }
  }

  // Insert into database
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('decks')
    .insert({ name: name.trim() })
    .select()
    .single()

  if (error) {
    console.error('Error creating deck:', error)
    return { success: false, errors: ['Failed to create deck. Please try again.'] }
  }

  // Revalidate the home page to show new deck
  revalidatePath('/')

  return { success: true, data }
}

/**
 * Get all decks with their card counts
 */
export async function getDecks(): Promise<DeckWithCount[]> {
  const supabase = getSupabase()

  // Get all decks
  const { data: decks, error: decksError } = await supabase
    .from('decks')
    .select('*')
    .order('created_at', { ascending: false })

  if (decksError) {
    console.error('Error fetching decks:', decksError)
    return []
  }

  // Get card counts for each deck
  const decksWithCounts: DeckWithCount[] = await Promise.all(
    (decks || []).map(async (deck) => {
      const { count } = await supabase
        .from('cards')
        .select('*', { count: 'exact', head: true })
        .eq('deck_id', deck.id)

      return {
        ...deck,
        card_count: count || 0,
      }
    })
  )

  return decksWithCounts
}

/**
 * Get a single deck by ID
 */
export async function getDeck(id: string): Promise<Deck | null> {
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('decks')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching deck:', error)
    return null
  }

  return data
}
