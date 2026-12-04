import type { Goal } from '../types/Goal'

const API_URL = `${import.meta.env.VITE_API_URL}/goals`

export async function getGoals(): Promise<Goal[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Failed to load goals')
  }

  return response.json()
}

export async function addGoal(text: string): Promise<Goal> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  })

  if (!response.ok) {
    throw new Error('Failed to add goal')
  }

  return response.json()
}

export async function deleteGoal(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })

  if (!response.ok) {
    throw new Error('Failed to delete goal')
  }
}