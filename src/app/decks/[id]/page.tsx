import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDeck } from '@/lib/actions/decks'
import { getCards } from '@/lib/actions/cards'

// Disable static prerendering - fetch data at runtime
export const dynamic = 'force-dynamic'

interface DeckPageProps {
  params: Promise<{ id: string }>
}

export default async function DeckPage({ params }: DeckPageProps) {
  const { id } = await params
  const deck = await getDeck(id)

  if (!deck) {
    notFound()
  }

  const cards = await getCards(id)

  return (
    <div>
      {/* Back link */}
      <Link
        href="/"
        className="text-indigo-600 hover:text-indigo-700 mb-6 inline-flex items-center gap-1"
      >
        ← Back to Decks
      </Link>

      {/* Deck header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{deck.name}</h1>
          <p className="text-gray-600 mt-1">
            {cards.length} {cards.length === 1 ? 'card' : 'cards'}
          </p>
        </div>
        <div className="flex gap-3">
          <Link href={`/decks/${id}/cards/new`} className="btn btn-secondary">
            + Add Card
          </Link>
          {cards.length > 0 && (
            <Link href={`/decks/${id}/study`} className="btn btn-primary">
              Study Now
            </Link>
          )}
        </div>
      </div>

      {/* Cards list */}
      {cards.length === 0 ? (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">🎴</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            No cards yet
          </h2>
          <p className="text-gray-600 mb-6">
            Add your first flashcard to this deck!
          </p>
          <Link href={`/decks/${id}/cards/new`} className="btn btn-primary">
            Add Your First Card
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">All Cards</h2>
          <div className="grid gap-3">
            {cards.map((card) => (
              <div key={card.id} className="card flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {card.front}
                  </p>
                  <p className="text-gray-500 text-sm truncate">{card.back}</p>
                </div>
                <div className="ml-4 flex-shrink-0">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      card.box === 1
                        ? 'bg-red-100 text-red-800'
                        : card.box === 5
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    Box {card.box}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
