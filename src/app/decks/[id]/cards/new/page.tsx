'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { createCard } from '@/lib/actions/cards'

export default function NewCardPage() {
  const router = useRouter()
  const params = useParams()
  const deckId = params.id as string

  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [errors, setErrors] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErrors([])
    setIsSubmitting(true)

    const result = await createCard(deckId, front, back)

    if (result.success) {
      // Clear form for adding another card
      setFront('')
      setBack('')
      setIsSubmitting(false)
      // Optionally redirect to deck page
      router.push(`/decks/${deckId}`)
    } else {
      setErrors(result.errors || ['Something went wrong'])
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      {/* Back link */}
      <Link
        href={`/decks/${deckId}`}
        className="text-indigo-600 hover:text-indigo-700 mb-6 inline-flex items-center gap-1"
      >
        ← Back to Deck
      </Link>

      <div className="card">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Add New Card</h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="front"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Front (Question)
            </label>
            <textarea
              id="front"
              value={front}
              onChange={(e) => setFront(e.target.value)}
              className="input min-h-[100px] resize-none"
              placeholder="Enter the question..."
              maxLength={200}
              autoFocus
            />
            <p className="text-sm text-gray-500 mt-1">
              {front.length}/200 characters
            </p>
          </div>

          <div className="mb-6">
            <label
              htmlFor="back"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Back (Answer)
            </label>
            <textarea
              id="back"
              value={back}
              onChange={(e) => setBack(e.target.value)}
              className="input min-h-[100px] resize-none"
              placeholder="Enter the answer..."
              maxLength={200}
            />
            <p className="text-sm text-gray-500 mt-1">
              {back.length}/200 characters
            </p>
          </div>

          {/* Error messages */}
          {errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              {errors.map((error, i) => (
                <p key={i} className="text-red-600 text-sm">
                  {error}
                </p>
              ))}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary flex-1"
            >
              {isSubmitting ? 'Saving...' : 'Save Card'}
            </button>
            <Link href={`/decks/${deckId}`} className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
