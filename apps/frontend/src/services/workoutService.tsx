import * as WorkoutRepo from '../repositories/workoutRepo'
import type { Workout } from '../types/Workout'

// Fetch available workouts
export async function fetchWorkouts(
  token: string | null
): Promise<Workout[]> {
  return await WorkoutRepo.fetchWorkouts(token)
}

// Validate workout name
function cleanName(name: string): string {
  if (name.trim().length < 4) {
    throw new Error(
      'Workout name must contain at least four characters.'
    )
  }

  return name.trim()
}

// Add a personal workout
export async function addWorkout(
  token: string,
  name: string,
  videoUrl: string
): Promise<void> {
  await WorkoutRepo.createWorkout(
    token,
    cleanName(name),
    videoUrl.trim()
  )
}

// Delete a personal workout
export async function removeWorkout(
  token: string,
  id: number
): Promise<void> {
  await WorkoutRepo.deleteWorkout(token, id)
}

// Rename a personal workout
export async function renameWorkout(
  token: string,
  id: number,
  name: string
): Promise<void> {
  await WorkoutRepo.updateWorkout(
    token,
    id,
    cleanName(name)
  )
}

// Search available workouts
export function searchWorkouts(
  term: string,
  workouts: Workout[]
): Workout[] {
  const searchTerm = term.trim().toLowerCase()

  return workouts.filter(workout =>
    workout.name.toLowerCase().includes(searchTerm)
  )
}