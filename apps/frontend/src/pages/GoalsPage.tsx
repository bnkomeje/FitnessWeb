import { useState } from 'react'
import { useGoals } from '../hooks/useGoals'

function GoalsPage() {
  const { goals, error, addGoal, deleteGoal } = useGoals()
  const [newGoal, setNewGoal] = useState('')

  async function handleAddGoal() {
    try {
      await addGoal(newGoal)
      setNewGoal('')
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message)
      }
    }
  }

  async function handleRemoveGoal(id: number) {
    try {
      await deleteGoal(id)
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message)
      }
    }
  }

  return (
    <section>
      <h2>My Fitness Goals</h2>
      <p>Create your own workout goals.</p>

      {error && <p role="alert">{error}</p>}

      <input
        type="text"
        placeholder="Complete 5 workouts this week"
        value={newGoal}
        onChange={(e) => setNewGoal(e.target.value)}
      />

      <button onClick={handleAddGoal}>Add Goal</button>

      <ul>
        {goals.map((goal) => (
          <li key={goal.id}>
            {goal.text}
            <button onClick={() => handleRemoveGoal(goal.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default GoalsPage