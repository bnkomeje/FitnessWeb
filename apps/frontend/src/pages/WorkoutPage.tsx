import type {
  Dispatch,
  SetStateAction
} from 'react'

import { Link } from 'react-router-dom'

import { SignInButton } from '@clerk/react'

import WorkoutSection from '../components/workout-section/WorkoutSection'

import { useWorkouts } from '../hooks/useWorkouts'

type WorkoutPageProps = {
  completedWorkouts: number

  setCompletedWorkouts:
    Dispatch<SetStateAction<number>>
}

/**
 * Displays shared and personal workouts.
 */
function WorkoutPage({
  completedWorkouts,
  setCompletedWorkouts
}: WorkoutPageProps) {

  const {
    workouts,
    error,
    isSignedIn,
    loading,
    removeWorkout,
    renameWorkout,
    refreshWorkouts
  } = useWorkouts()

  return (
    <main className="workout-page">

      <h1>Workouts</h1>

      <p>
        Completed Workouts: {completedWorkouts}
      </p>

      {isSignedIn ? (
        <Link
          to="/add-workout"
          className="add-workout-link"
        >
          Add New Workout
        </Link>
      ) : (
        <p>
          Browse shared workouts or{' '}

          <SignInButton mode="modal">
            <button type="button">
              Sign in
            </button>
          </SignInButton>

          {' '}to save your own.
        </p>
      )}

      {loading && (
        <p role="status">
          Loading workouts...
        </p>
      )}

      {error && (
        <p role="alert">
          {error}

          <button
            onClick={() => void refreshWorkouts()}
          >
            Reload list
          </button>
        </p>
      )}

      <WorkoutSection
        workouts={workouts}
        removeWorkout={removeWorkout}
        renameWorkout={renameWorkout}
        setCompletedWorkouts={setCompletedWorkouts}
      />

    </main>
  )
}

export default WorkoutPage