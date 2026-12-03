
import type { Workout } from '../types/Workout'

const API_URL = `${import.meta.env.VITE_API_URL}/workouts`

const listeners = new Set<() => void>()

function notifyListeners(): void {
  listeners.forEach(listener => listener())
}

export function subscribe(
  listener: () => void
): () => void {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

// GET all workouts
export async function fetchWorkouts(): Promise<Workout[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Failed to fetch workouts')
  }

  return response.json()
}

// GET workout by ID
export async function getWorkoutById(
  id: number
): Promise<Workout | undefined> {
  const response = await fetch(`${API_URL}/${id}`)

  if (response.status === 404) {
    return undefined
  }

  if (!response.ok) {
    throw new Error('Failed to fetch workout')
  }

  return response.json()
}

// POST new workout
export async function createWorkout(
  workout: Omit<Workout, 'id'>
): Promise<Workout> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(workout)
  })

  if (!response.ok) {
    throw new Error('Failed to create workout')
  }

  const newWorkout = await response.json()

  notifyListeners()

  return newWorkout
}

// PUT update workout
export async function updateWorkout(
  workout: Workout
): Promise<Workout> {
  const response = await fetch(
    `${API_URL}/${workout.id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: workout.name,
        videoUrl: workout.videoUrl
      })
    }
  )

  if (!response.ok) {
    throw new Error('Failed to update workout')
  }

  const updatedWorkout = await response.json()

  notifyListeners()

  return updatedWorkout
}

// DELETE workout
export async function deleteWorkout(
  id: number
): Promise<void> {
  const response = await fetch(
    `${API_URL}/${id}`,
    {
      method: 'DELETE'
    }
  )

  if (!response.ok) {
    throw new Error('Failed to delete workout')
  }

  notifyListeners()
}
