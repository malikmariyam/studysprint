import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Lazy-initialized Supabase client
let _supabase: SupabaseClient | null = null

/**
 * Get the Supabase client (lazy initialization)
 * This avoids throwing errors at build time when env vars aren't set
 */
export function getSupabase(): SupabaseClient {
  if (_supabase) return _supabase

  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SECRET_KEY

  if (!supabaseUrl) {
    throw new Error('Missing SUPABASE_URL environment variable')
  }

  if (!supabaseKey) {
    throw new Error('Missing SUPABASE_SECRET_KEY environment variable')
  }

  _supabase = createClient(supabaseUrl, supabaseKey)
  return _supabase
}

// Type definitions for our database tables
export interface Deck {
  id: string
  name: string
  created_at: string
}

export interface Card {
  id: string
  deck_id: string
  front: string
  back: string
  box: number
  created_at: string
}

// Deck with card count for display
export interface DeckWithCount extends Deck {
  card_count: number
}
