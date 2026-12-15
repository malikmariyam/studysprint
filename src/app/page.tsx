import Link from 'next/link'
import { getDecks } from '@/lib/actions/decks'

// Disable static prerendering - fetch data at runtime
export const dynamic = 'force-dynamic'

export default async function Home() {
  const decks = await getDecks()

  return (
    <div>
      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Decks</h1>
          <p className="text-gray-600 mt-1">
            Create flashcard decks and study with spaced repetition
          </p>
        </div>
        <Link href="/decks/new" className="btn btn-primary">
          + New Deck
        </Link>
      </div>

      {/* Deck grid */}
      {decks.length === 0 ? (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            No decks yet
          </h2>
          <p className="text-gray-600 mb-6">
            Create your first deck to start studying!
          </p>
          <Link href="/decks/new" className="btn btn-primary">
            Create Your First Deck
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {decks.map((deck) => (
            <Link
              key={deck.id}
              href={`/decks/${deck.id}`}
              className="card hover:shadow-md transition-shadow"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                {deck.name}
              </h2>
              <p className="text-gray-600">
                {deck.card_count} {deck.card_count === 1 ? 'card' : 'cards'}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
