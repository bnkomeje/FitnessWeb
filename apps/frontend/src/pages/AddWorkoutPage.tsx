import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWorkouts } from "../hooks/useWorkouts";

export default function AddWorkoutPage() {
  const navigate = useNavigate();
  const { addWorkout } = useWorkouts();

  const [name, setName] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter a workout name.");
      return;
    }

    setIsSubmitting(true);

    try {
      const added = await addWorkout(
        name.trim(),
        videoUrl.trim()
      );

      if (added) {
        navigate("/workouts");
      } else {
        setError("Failed to add workout.");
      }
    } catch {
      setError("Unable to connect to the backend.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-workout-page">
      <h1>Add Workout</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Workout Name</label>

          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter workout name"
            required
          />
        </div>

        <div>
          <label htmlFor="videoUrl">Video URL</label>

          <input
            id="videoUrl"
            type="text"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Enter YouTube video URL"
          />
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Adding Workout..." : "Add Workout"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/workouts")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}