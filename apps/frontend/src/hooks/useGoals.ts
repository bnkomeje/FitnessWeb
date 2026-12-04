import { useEffect, useState } from 'react'
import type { Goal } from '../types/Goal'
import {
  loadGoals,
  createGoal,
  removeGoal
} from '../services/goalsService'

export function useGoals() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    loadGoals()
      .then(setGoals)
      .catch(() => setError('Failed to load goals'))
  }, [])

  const addGoal = async (text: string) => {
    await createGoal(text)
    setGoals(await loadGoals())
  }

  const deleteGoal = async (id: number) => {
    await removeGoal(id)
    setGoals(await loadGoals())
  }

  return { goals, error, addGoal, deleteGoal }
}