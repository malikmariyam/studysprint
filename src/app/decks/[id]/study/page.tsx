'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { getStudyCards, updateCardBox } from '@/lib/actions/cards'
import { Card } from '@/lib/supabase'

export default function StudyPage() {
  const params = useParams()
  const router = useRouter()
  const deckId = params.id as string

  const [cards, setCards] = useState<Card[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isComplete, setIsComplete] = useState(false)
  const [reviewedCount, setReviewedCount] = useState(0)

  // Load cards on mount
  useEffect(() => {
    async function loadCards() {
      const studyCards = await getStudyCards(deckId)
      setCards(studyCards)
      setIsLoading(false)
      if (studyCards.length === 0) {
        setIsComplete(true)
      }
    }
    loadCards()
  }, [deckId])

  const currentCard = cards[currentIndex]

  async function handleAnswer(isCorrect: boolean) {
    if (!currentCard) return

    // Update the card's box in the database
    await updateCardBox(currentCard.id, currentCard.box, isCorrect)

    // Move to next card
    setReviewedCount((prev) => prev + 1)
    setIsFlipped(false)

    if (currentIndex + 1 >= cards.length) {
      setIsComplete(true)
    } else {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-500">Loading cards...</div>
      </div>
    )
  }

  if (isComplete) {
    return (
      <div className="max-w-md mx-auto text-center">
        <div className="card py-12">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Study Session Complete!
          </h1>
          <p className="text-gray-600 mb-6">
            You reviewed {reviewedCount} {reviewedCount === 1 ? 'card' : 'cards'}
          </p>
          <div className="flex gap-3 justify-center">
            <Link href={`/decks/${deckId}`} className="btn btn-primary">
              Back to Deck
            </Link>
            <button
              onClick={() => {
                setCurrentIndex(0)
                setIsComplete(false)
                setReviewedCount(0)
                setIsFlipped(false)
              }}
              className="btn btn-secondary"
            >
              Study Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto">
      {/* Back link */}
      <Link
        href={`/decks/${deckId}`}
        className="text-indigo-600 hover:text-indigo-700 mb-6 inline-flex items-center gap-1"
      >
        ← Exit Study
      </Link>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>
            Card {currentIndex + 1} of {cards.length}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              currentCard.box === 1
                ? 'bg-red-100 text-red-800'
                : currentCard.box === 5
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}
          >
            Box {currentCard.box}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Flashcard */}
      <div
        className={`card min-h-[300px] flex items-center justify-center cursor-pointer transition-all ${
          isFlipped ? 'bg-indigo-50' : ''
        }`}
        onClick={() => !isFlipped && setIsFlipped(true)}
      >
        <div className="text-center p-6">
          {!isFlipped ? (
            <>
              <p className="text-xl font-medium text-gray-900 mb-4">
                {currentCard.front}
              </p>
              <p className="text-sm text-gray-500">Tap to reveal answer</p>
            </>
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-2">Answer:</p>
              <p className="text-xl font-medium text-indigo-900">
                {currentCard.back}
              </p>
            </>
          )}
        </div>
      </div>

      {/* Answer buttons */}
      {isFlipped && (
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => handleAnswer(false)}
            className="btn btn-error flex-1 py-4 text-lg"
          >
            ❌ Missed it
          </button>
          <button
            onClick={() => handleAnswer(true)}
            className="btn btn-success flex-1 py-4 text-lg"
          >
            ✓ Got it
          </button>
        </div>
      )}

      {/* Instructions */}
      {!isFlipped && (
        <p className="text-center text-gray-500 mt-6 text-sm">
          Think of the answer, then tap the card to check
        </p>
      )}
    </div>
  )
}
