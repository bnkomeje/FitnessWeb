import type { FitnessTip } from '../types/FitnessTip'

const API_URL = 'http://localhost:3000/api/v1/fitness-tips'

export async function getFitnessTips(): Promise<FitnessTip[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Failed to load fitness tips')
  }

  return response.json()
}

export async function addFitnessTip(text: string): Promise<FitnessTip> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  })

  if (!response.ok) {
    throw new Error('Failed to add fitness tip')
  }

  return response.json()
}

export async function updateFitnessTip(id: number, text: string): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  })

  if (!response.ok) {
    throw new Error('Failed to update fitness tip')
  }
}

export async function deleteFitnessTip(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })

  if (!response.ok) {
    throw new Error('Failed to delete fitness tip')
  }
}