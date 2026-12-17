import { useState } from 'react'

import {
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import {
  Show,
  useAuth
} from '@clerk/react'

import './App.css'

import Layout from './components/layout/Layout'
import Home from './pages/Home'
import SearchPage from './pages/SearchPage'
import WorkoutPage from './pages/WorkoutPage'
import AddWorkoutPage from './pages/AddWorkoutPage'
import HelpPage from './pages/HelpPage'
import FitnessTipsPage from './pages/FitnessTipsPage'
import GoalsPage from './pages/GoalsPage'

function App() {
  const {
    isLoaded,
    sessionId,
    userId
  } = useAuth()

  if (!isLoaded) {
    return (
      <p role="status">
        Loading FitnessWeb...
      </p>
    )
  }

  return (
    <SessionRoutes
      key={JSON.stringify([sessionId, userId])}
    />
  )
}

/**
 * Clears previous session information when
 * the authenticated user changes.
 */
function SessionRoutes() {
  const [
    completedWorkouts,
    setCompletedWorkouts
  ] = useState(0)

  return (
    <Routes>

      <Route path="/" element={<Layout />}>

        <Route
          index
          element={<Home />}
        />

        <Route
          path="search"
          element={<SearchPage />}
        />

        <Route
          path="workouts"
          element={
            <WorkoutPage
              completedWorkouts={completedWorkouts}
              setCompletedWorkouts={setCompletedWorkouts}
            />
          }
        />

        <Route
          path="fitness-tips"
          element={
            <FitnessTipsPage
              completedWorkouts={completedWorkouts}
              setCompletedWorkouts={setCompletedWorkouts}
            />
          }
        />

        <Route
          path="add-workout"
          element={
            <Show
              when="signed-in"
              fallback={
                <Navigate
                  to="/workouts"
                  replace
                />
              }
            >
              <AddWorkoutPage />
            </Show>
          }
        />

        <Route
          path="help"
          element={<HelpPage />}
        />

        <Route
          path="goals"
          element={<GoalsPage />}
        />

      </Route>

    </Routes>
  )
}

export default App