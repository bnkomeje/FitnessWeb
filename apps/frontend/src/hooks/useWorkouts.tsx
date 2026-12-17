import { useAuth } from '@clerk/react'

import {
  useCallback,
  useEffect,
  useRef,
  useState
} from 'react'

import type { Workout } from '../types/Workout'

import * as service from '../services/workoutService'

/**
 * Manages workouts for the current Clerk session.
 */
export function useWorkouts(loadList = true) {
  const {
    getToken,
    isSignedIn
  } = useAuth()

  const [workouts, setWorkouts] =
    useState<Workout[]>([])

  const [loading, setLoading] =
    useState(loadList)

  const [error, setError] =
    useState('')

  const version = useRef(0)

  /**
   * Retrieves the current Clerk session token.
   */
  const requireToken = useCallback(async () => {
    const token = await getToken()

    if (!token) {
      throw new Error('Please sign in again.')
    }

    return token
  }, [getToken])

  /**
   * Retrieves workouts for the current user.
   */
  const refreshWorkouts = useCallback(async () => {
    const current = ++version.current

    setLoading(true)
    setError('')

    try {
      const token = isSignedIn
        ? await requireToken()
        : null

      const rows = await service.fetchWorkouts(token)

      if (current === version.current) {
        setWorkouts(rows)
      }

    } catch (problem) {
      if (current === version.current) {
        setWorkouts([])

        setError(
          problem instanceof Error
            ? problem.message
            : 'Could not load workouts.'
        )
      }

    } finally {
      if (current === version.current) {
        setLoading(false)
      }
    }
  }, [isSignedIn, requireToken])

  useEffect(() => {
    if (loadList) {
      void refreshWorkouts()
    }

    return () => {
      version.current++
    }
  }, [loadList, refreshWorkouts])

  /**
   * Performs authenticated workout changes.
   */
  async function save(
    action: (token: string) => Promise<void>
  ) {
    setError('')

    try {
      const token = await requireToken()

      await action(token)

      if (loadList) {
        await refreshWorkouts()
      }

      return true

    } catch (problem) {
      setError(
        problem instanceof Error
          ? problem.message
          : 'Unable to save workout.'
      )

      return false
    }
  }

  async function addWorkout(
    name: string,
    videoUrl: string
  ) {
    return save(token =>
      service.addWorkout(
        token,
        name,
        videoUrl
      )
    )
  }

  async function renameWorkout(
    id: number,
    name: string
  ) {
    return save(token =>
      service.renameWorkout(
        token,
        id,
        name
      )
    )
  }

  async function removeWorkout(id: number) {
    return save(token =>
      service.removeWorkout(
        token,
        id
      )
    )
  }

  return {
    workouts,
    loading,
    error,
    refreshWorkouts,
    isSignedIn,
    addWorkout,
    renameWorkout,
    removeWorkout
  }
}