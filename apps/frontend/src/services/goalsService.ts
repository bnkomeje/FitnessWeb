import type { Goal } from '../types/Goal'
import {
  getGoals,
  addGoal,
  deleteGoal
} from '../repositories/goalsRepository'

export function validateGoal(input: string): string {
  const goal = input.trim()

  if (goal.length < 5 || !/[a-zA-Z]/.test(goal)) {
    throw new Error('Please enter a valid goal (at least 5 characters)')
  }

  return goal
}

export async function loadGoals(): Promise<Goal[]> {
  return getGoals()
}

export async function createGoal(text: string): Promise<Goal> {
  return addGoal(validateGoal(text))
}

export async function removeGoal(id: number): Promise<void> {
  await deleteGoal(id)
}