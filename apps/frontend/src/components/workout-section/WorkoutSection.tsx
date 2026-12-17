import type { Dispatch, SetStateAction } from 'react'
import type { Workout } from '../../types/Workout'

type WorkoutSectionProps = {
  workouts: Workout[]

  removeWorkout: (
    id: number
  ) => Promise<boolean>

  renameWorkout: (
    id: number,
    name: string
  ) => Promise<boolean>

  setCompletedWorkouts: Dispatch<SetStateAction<number>>
}

function WorkoutSection({
  workouts,
  removeWorkout,
  renameWorkout,
  setCompletedWorkouts
}: WorkoutSectionProps) {

  // Complete a workout
  function completeWorkout() {
    setCompletedWorkouts(total => total + 1)
  }

  // Update a workout name
  async function handleEdit(
    id: number,
    currentName: string
  ) {
    const newName = window.prompt(
      'Enter the new workout name:',
      currentName
    )

    if (newName === null || !newName.trim()) {
      return
    }

    await renameWorkout(id, newName.trim())
  }

  // Delete a workout
  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this workout?'
    )

    if (confirmed) {
      await removeWorkout(id)
    }
  }

  // Convert YouTube URL to an embed URL
  function getYouTubeEmbedUrl(videoUrl: string): string {
    if (!videoUrl) {
      return ''
    }

    try {
      const url = new URL(videoUrl)
      let videoId = ''

      if (
        url.hostname === 'youtu.be' ||
        url.hostname === 'www.youtu.be'
      ) {
        videoId = url.pathname.slice(1)
      } else if (
        url.hostname === 'youtube.com' ||
        url.hostname === 'www.youtube.com' ||
        url.hostname === 'm.youtube.com'
      ) {
        if (
          url.pathname.startsWith('/shorts/') ||
          url.pathname.startsWith('/embed/')
        ) {
          videoId = url.pathname.split('/')[2] ?? ''
        } else {
          videoId = url.searchParams.get('v') ?? ''
        }
      }

      return videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : ''
    } catch {
      return ''
    }
  }

  return (
    <section className="workout-section">
      <h2>Your Workouts</h2>

      <p>Choose from your available workouts.</p>

      <div className="workout-table-wrapper">
        <table className="workout-table">
          <thead>
            <tr>
              <th>Workout</th>
              <th>Video</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {workouts.map(workout => (
              <tr key={workout.id}>
                <td>
                  {workout.name}

                  <small>
                    {workout.isPersonal
                      ? ' (Personal)'
                      : ' (Shared)'}
                  </small>
                </td>

                <td>
                  {getYouTubeEmbedUrl(workout.videoUrl)
                    ? 'Available'
                    : 'No Video'}
                </td>

                <td>
                  <div className="workout-actions">

                    <button
                      type="button"
                      onClick={completeWorkout}
                    >
                      ✅ Complete
                    </button>

                    {workout.isPersonal && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(
                              workout.id,
                              workout.name
                            )
                          }
                        >
                          ✏️ Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(workout.id)
                          }
                        >
                          🗑️ Remove
                        </button>
                      </>
                    )}

                  </div>
                </td>
              </tr>
            ))}

            {workouts.length === 0 && (
              <tr>
                <td colSpan={3}>
                  No workouts available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="exercise-videos">
        <h2>Exercise Videos</h2>

        <p>
          Watch the exercises without leaving the website.
        </p>

        <div className="video-grid">
          {workouts.map(workout => {
            const embedUrl = getYouTubeEmbedUrl(
              workout.videoUrl
            )

            if (!embedUrl) {
              return null
            }

            return (
              <div
                className="video-card"
                key={workout.id}
              >
                <h3>{workout.name}</h3>

                <div className="video-frame">
                  <iframe
                    src={embedUrl}
                    title={`${workout.name} exercise video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WorkoutSection