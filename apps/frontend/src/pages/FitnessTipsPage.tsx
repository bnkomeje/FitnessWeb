import { SignInButton, useAuth } from '@clerk/react'
import { useFitnessTips } from '../hooks/useFitnessTips'
import FitnessTipsForm from '../components/fitness-tips-form/FitnessTipsForm'
import FitnessTipItem from '../components/fitness-tip-item/FitnessTipItem'
import './FitnessTipsPage.css'

type FitnessTipsPageProps = {
  completedWorkouts: number
  setCompletedWorkouts: React.Dispatch<React.SetStateAction<number>>
}

/**
 * Displays fitness tips and the completed workout count.
 * Resets personal tips and drafts when the user session changes.
 */
export default function FitnessTipsPage({
  completedWorkouts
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
          <span aria-live="polite">
            <strong>{completedWorkouts}</strong> Completed workouts
          </span>
        </div>
      </div>

      {isLoaded ? (
        <TipLists
          key={isSignedIn ? `${userId}-${sessionId}` : 'guest'}
          signedIn={isSignedIn}
        />
      ) : (
        <p role="status">Checking your session...</p>
      )}
    </section>
  )
}

/**
 * Displays personal tips first for logged-in users.
 * Guests can view general tips and log in through Clerk.
 * The backend checks ownership of personal fitness tips.
 */
function TipLists({ signedIn }: { signedIn: boolean }) {
  const { tips, error, loading, addTip, updateTip, deleteTip } =
    useFitnessTips()

  if (loading) return <p role="status">Loading tips...</p>
  if (error) return <p role="alert">{error}</p>

  // Separate general tips from personal tips.
  const general = tips.filter(tip => tip.userId === null)
  const personal = tips.filter(tip => typeof tip.userId === 'number')

  return (
    <div className="tips-columns">

      {/* Personal tips are available only after login. */}
      {signedIn && (
        <section className="tips-personal">
          <span className="tip-badge personal-badge">Personal</span>

          <h2>My Fitness Tips</h2>
          <p>Only you can see and manage these tips.</p>

          <FitnessTipsForm onAdd={addTip} />

          {personal.length === 0 && (
            <p>You haven't added any tips yet.</p>
          )}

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
        </section>
      )}

      {/* General tips are available to everyone. */}
      <section className="tips-general">
        <span className="tip-badge general-badge">General</span>

        <h2>General Fitness Tips</h2>
        <p>Fitness tips available to everyone.</p>

        {general.length === 0 && <p>No general tips yet.</p>}

        <ul>
          {general.map(tip => (
            <li key={tip.id}>{tip.text}</li>
          ))}
        </ul>
      </section>

      {/* Guests can log in directly from the Fitness Tips page. */}
      {!signedIn && (
        <section className="tips-personal">
          <span className="tip-badge personal-badge">Personal</span>

          <h2>Save Your Own Tips</h2>
          <p>Log in to add, edit and remove your personal fitness tips.</p>

          <SignInButton mode="modal">
            <button type="button" className="tips-login">
              Log In
            </button>
          </SignInButton>
        </section>
      )}
    </div>
  )
}