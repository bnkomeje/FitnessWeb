import { useAuth } from '@clerk/react'
import { useFitnessTips } from '../hooks/useFitnessTips'
import FitnessTipsForm from '../components/fitness-tips-form/FitnessTipsForm'
import FitnessTipItem from '../components/fitness-tip-item/FitnessTipItem'
import './FitnessTipsPage.css'

type FitnessTipsPageProps = {
  completedWorkouts: number
  setCompletedWorkouts: React.Dispatch<React.SetStateAction<number>>
}

/** Keeps the workout counter and resets saved tips and drafts when the session changes. */
export default function FitnessTipsPage({
  completedWorkouts,
  setCompletedWorkouts
}: FitnessTipsPageProps) {
  const { isLoaded, isSignedIn, sessionId, userId } = useAuth()

  return (
    <section className="tips-page">
      <div className="tips-heading">
        <div>
          <h1>Fitness <span>Tips</span></h1>
          <p>Simple ways to stay active and build healthy habits.</p>
        </div>
        <div className="tips-counter">
          <span aria-live="polite"><strong>{completedWorkouts}</strong> Completed workouts</span>
          <button type="button" onClick={() => setCompletedWorkouts(count => count + 1)}>
            + Add Completed Workout
          </button>
        </div>
      </div>
      {isLoaded ? (
        <TipLists
          key={isSignedIn ? `${userId}-${sessionId}` : 'guest'}
          signedIn={isSignedIn}
        />
      ) : <p role="status">Checking your session...</p>}
    </section>
  )
}

/** General tips are read-only. The backend filters personal tips by owner. */
function TipLists({ signedIn }: { signedIn: boolean }) {
  const { tips, error, loading, addTip, updateTip, deleteTip } = useFitnessTips()
  if (loading) return <p role="status">Loading tips...</p>
  if (error) return <p role="alert">{error}</p>

  const general = tips.filter(tip => tip.userId === null)
  const personal = tips.filter(tip => typeof tip.userId === 'number')

  return (
    <div className="tips-columns">
      <section className="tips-general">
        <h2>General Tips</h2>
        {general.length === 0 && <p>No general tips yet.</p>}
        <ul>
          {general.map(tip => <li key={tip.id}>{tip.text}</li>)}
        </ul>
      </section>
      <section className="tips-personal">
        {signedIn ? (
          <>
            <h2>My Tips</h2>
            <FitnessTipsForm onAdd={addTip} />
            {personal.length === 0 && <p>You haven't added any tips yet.</p>}
            <ul>
              {personal.map(tip => (
                <FitnessTipItem
                  key={tip.id}
                  tip={tip.text}
                  onEdit={text => updateTip(tip.id, text)}
                  onRemove={() => deleteTip(tip.id)}
                />
              ))}
            </ul>
          </>
        ) : (
          <>
            <h2>Save your own tips</h2>
            <p>Log in or register to keep a private list of tips you can edit anytime.</p>
          </>
        )}
      </section>
    </div>
  )
}
