import prisma from "../../../config/prisma";
import type { Workout } from "@prisma/client";

type Input = Pick<Workout, "name"> &
  Partial<Pick<Workout, "videoUrl">>;

/**
 * Returns shared workouts and workouts
 * belonging to the logged-in user.
 */
function visible(userId: number | null) {
  return {
    OR: [
      { userId: null },
      { userId }
    ]
  };
}

/**
 * Prepares workout information for the frontend
 * without exposing database user IDs.
 */
function present({
  id,
  name,
  videoUrl,
  userId
}: Workout) {
  return {
    id,
    name,
    videoUrl,
    isPersonal: userId !== null
  };
}

/**
 * Retrieves workouts available to the current user.
 */
export async function getAllWorkouts(
  userId: number | null
) {
  const rows = await prisma.workout.findMany({
    where: visible(userId),

    orderBy: {
      id: "asc"
    }
  });

  return rows.map(present);
}

/**
 * Retrieves an accessible workout by ID.
 */
export async function getWorkoutById(
  id: number,
  userId: number | null
) {
  const row = await prisma.workout.findFirst({
    where: {
      id,
      ...visible(userId)
    }
  });

  return row && present(row);
}

/**
 * Creates a personal workout.
 */
export async function createWorkout(
  userId: number,
  { name, videoUrl }: Input
) {
  const workout = await prisma.workout.create({
    data: {
      name,
      videoUrl,
      userId
    }
  });

  return present(workout);
}

/**
 * Updates a workout owned by the current user.
 */
export async function updateWorkout(
  id: number,
  userId: number,
  { name, videoUrl }: Partial<Input>
) {
  const [row] = await prisma.workout.updateManyAndReturn({
    where: {
      id,
      userId
    },

    data: {
      name,
      videoUrl
    }
  });

  return row && present(row);
}

/**
 * Deletes a workout owned by the current user.
 */
export async function deleteWorkout(
  id: number,
  userId: number
) {
  const result = await prisma.workout.deleteMany({
    where: {
      id,
      userId
    }
  });

  return result.count === 1;
}