import type { FitnessTip } from '../types/FitnessTip'
import {
  getFitnessTips,
  addFitnessTip,
  updateFitnessTip,
  deleteFitnessTip
} from '../repositories/fitnessTipsRepository'

/**
 * Checks if a fitness tip is valid
 */
export function validateFitnessTip(input: string): string {
  const tip = input.trim()

  if (tip.length < 5 || !/[a-zA-Z]/.test(tip)) {
    throw new Error('Please enter a fitness tip (at least 5 characters)')
  }

  return tip
}

/**
 * Gets all fitness tips
 */
export async function loadFitnessTips(): Promise<FitnessTip[]> {
  return getFitnessTips()
}

/**
 * Adds a valid fitness tip
 */
export async function createFitnessTip(text: string): Promise<FitnessTip> {
  return addFitnessTip(validateFitnessTip(text))
}

/**
 * Updates a fitness tip
 */
export async function editFitnessTip(id: number, text: string): Promise<void> {
  await updateFitnessTip(id, validateFitnessTip(text))
}

/**
 * Removes a fitness tip
 */
export async function removeFitnessTip(id: number): Promise<void> {
  await deleteFitnessTip(id)
}