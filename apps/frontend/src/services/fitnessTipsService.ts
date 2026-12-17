import {
  getFitnessTips,
  addFitnessTip,
  updateFitnessTip,
  deleteFitnessTip
} from '../repositories/fitnessTipsRepository'

/** Applies the same length and letter checks as the backend. */
export function validateFitnessTip(input: string): string {
  const tip = input.trim()
  if (tip.length < 5 || !/[a-zA-Z]/.test(tip)) {
    throw new Error('Enter at least 5 characters including a letter.')
  }
  return tip
}

/** Loads the tips visible to the current visitor. */
export function loadFitnessTips(token: string | null = null) {
  return getFitnessTips(token)
}

/** Checks a new tip before saving it to this account. */
export function createFitnessTip(text: string, token: string) {
  return addFitnessTip(validateFitnessTip(text), token)
}

/** Checks the edited text before replacing the saved tip. */
export function editFitnessTip(id: number, text: string, token: string) {
  return updateFitnessTip(id, validateFitnessTip(text), token)
}

/** Requests deletion using the signed-in user's token. */
export function removeFitnessTip(id: number, token: string) {
  return deleteFitnessTip(id, token)
}
