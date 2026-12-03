
import * as WorkoutRepo from '../repositories/workoutRepo'
import type { Workout } from '../types/Workout'

export async function fetchWorkouts(): Promise<Workout[]> {
  return await WorkoutRepo.fetchWorkouts()
}

export function subscribe(
  listener: () => void
): () => void {
  return WorkoutRepo.subscribe(listener)
}

export async function addWorkout(
  name: string,
  videoUrl: string
): Promise<boolean> {
  const cleanedName = name.trim()

  if (!cleanedName) {
    return false
  }

  await WorkoutRepo.createWorkout({
    name: cleanedName,
    videoUrl: videoUrl.trim()
  })

  return true
}

export async function removeWorkout(
  id: number
): Promise<void> {
  await WorkoutRepo.deleteWorkout(id)
}

export async function renameWorkout(
  id: number,
  name: string
): Promise<boolean> {
  const cleanedName = name.trim()

  if (!cleanedName) {
    return false
  }

  const workout = await WorkoutRepo.getWorkoutById(id)

  if (!workout) {
    return false
  }

  await WorkoutRepo.updateWorkout({
    ...workout,
    name: cleanedName
  })

  return true
}

export function searchWorkouts(
  term: string,
  workouts: Workout[]
): Workout[] {
  const searchTerm = term.trim().toLowerCase()

  return workouts.filter(workout =>
    workout.name.toLowerCase().includes(searchTerm)
  )
}