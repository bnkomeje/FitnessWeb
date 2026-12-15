import type { Workout } from '../types/Workout'

const API_URL =
  `${import.meta.env.VITE_API_URL}/workouts`

/**
 * Sends requests to the workout API.
 * Authenticated requests include a Clerk token.
 */
async function request(
  token: string | null,
  method: string,
  path = '',
  body?: object
) {
  if (!token && method !== 'GET') {
    throw new Error('Sign in to manage workouts.')
  }

  const headers = new Headers()

  if (token) {
    headers.set(
      'Authorization',
      `Bearer ${token}`
    )
  }

  if (body) {
    headers.set(
      'Content-Type',
      'application/json'
    )
  }

  const response = await fetch(
    API_URL + path,
    {
      method,
      headers,
      body: body && JSON.stringify(body),
      cache: 'no-store'
    }
  )

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Please sign in again.')
    }

    if (response.status === 404) {
      throw new Error('Workout no longer available.')
    }

    if (response.status === 400) {
      throw new Error(
        'Use at least four characters and a valid video URL or leave the URL blank.'
      )
    }

    throw new Error(
      'Workout request failed. Please try again.'
    )
  }

  return response
}

/**
 * Retrieves shared and personal workouts.
 */
export async function fetchWorkouts(
  token: string | null
): Promise<Workout[]> {

  const response = await request(
    token,
    'GET'
  )

  return response.json()
}

/**
 * Creates a personal workout.
 */
export async function createWorkout(
  token: string,
  name: string,
  videoUrl: string
) {
  await request(
    token,
    'POST',
    '',
    { name, videoUrl }
  )
}

/**
 * Updates an existing personal workout.
 */
export async function updateWorkout(
  token: string,
  id: number,
  name: string
) {
  await request(
    token,
    'PUT',
    `/${id}`,
    { name }
  )
}

/**
 * Deletes a personal workout.
 */
export async function deleteWorkout(
  token: string,
  id: number
) {
  await request(
    token,
    'DELETE',
    `/${id}`
  )
}