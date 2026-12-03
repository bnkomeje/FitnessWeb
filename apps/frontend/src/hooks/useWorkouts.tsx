
import { useEffect, useState } from 'react'
import type { Workout } from '../types/Workout'
import * as WorkoutService from '../services/workoutService'

export function useWorkouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Load workouts from the backend
  async function refreshWorkouts() {
    try {
      setLoading(true)

      const data = await WorkoutService.fetchWorkouts()

      setWorkouts(data)
      setError(null)
    } catch (problem) {
      setError(String(problem))
    } finally {
      setLoading(false)
    }
  }

  // Load workouts when the component mounts
  useEffect(() => {
    void refreshWorkouts()

    const unsubscribe = WorkoutService.subscribe(() => {
      void refreshWorkouts()
    })

    return unsubscribe
  }, [])

  // Add a new workout
  async function addWorkout(
    name: string,
    videoUrl: string
  ): Promise<boolean> {
    try {
      setError(null)

      return await WorkoutService.addWorkout(
        name,
        videoUrl
      )
    } catch (problem) {
      setError(String(problem))
      return false
    }
  }

  // Remove an existing workout
  async function removeWorkout(
    id: number
  ): Promise<void> {
    try {
      setError(null)

      await WorkoutService.removeWorkout(id)
    } catch (problem) {
      setError(String(problem))
    }
  }

  // Rename an existing workout
  async function renameWorkout(
    id: number,
    name: string
  ): Promise<boolean> {
    try {
      setError(null)

      return await WorkoutService.renameWorkout(id, name)
    } catch (problem) {
      setError(String(problem))
      return false
    }
  }

  return {
    workouts,
    error,
    loading,
    refreshWorkouts,
    addWorkout,
    removeWorkout,
    renameWorkout
  }
}
