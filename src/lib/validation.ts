/**
 * Validation functions for StudySprint
 * These are pure functions that validate user input
 */

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

/**
 * Validates a deck name
 * @param name - The deck name to validate
 * @returns ValidationResult with valid flag and any error messages
 */
export function validateDeck(name: string): ValidationResult {
  const errors: string[] = []

  // Trim the name for validation
  const trimmedName = name.trim()

  // Check if name is empty
  if (!trimmedName) {
    errors.push('Name is required')
  } else if (trimmedName.length > 80) {
    // Check if name exceeds max length
    errors.push('Name must be 80 characters or less')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Validates a flashcard's front and back content
 * @param front - The question side of the card
 * @param back - The answer side of the card
 * @returns ValidationResult with valid flag and any error messages
 */
export function validateCard(front: string, back: string): ValidationResult {
  const errors: string[] = []

  // Trim for validation
  const trimmedFront = front.trim()
  const trimmedBack = back.trim()

  // Validate front
  if (!trimmedFront) {
    errors.push('Front is required')
  } else if (trimmedFront.length > 200) {
    errors.push('Front must be 200 characters or less')
  }

  // Validate back
  if (!trimmedBack) {
    errors.push('Back is required')
  } else if (trimmedBack.length > 200) {
    errors.push('Back must be 200 characters or less')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}
