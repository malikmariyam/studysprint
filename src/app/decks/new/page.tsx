'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createDeck } from '@/lib/actions/decks'

export default function NewDeckPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [errors, setErrors] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErrors([])
    setIsSubmitting(true)

    const result = await createDeck(name)

    if (result.success && result.data) {
      router.push(`/decks/${result.data.id}`)
    } else {
      setErrors(result.errors || ['Something went wrong'])
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      {/* Back link */}
      <Link
        href="/"
        className="text-indigo-600 hover:text-indigo-700 mb-6 inline-flex items-center gap-1"
      >
        ← Back to Decks
      </Link>

      <div className="card">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Create New Deck
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Deck Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input"
              placeholder="e.g., Spanish Vocabulary"
              maxLength={80}
              autoFocus
            />
            <p className="text-sm text-gray-500 mt-1">
              {name.length}/80 characters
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
              {isSubmitting ? 'Creating...' : 'Create Deck'}
            </button>
            <Link href="/" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
