import prisma from "../../../config/prisma";

export const getAllWorkouts = async () => {
  return await prisma.workout.findMany({
    orderBy: { id: "asc" }
  });
};

export const getWorkoutById = async (id: number) => {
  return await prisma.workout.findUnique({
    where: { id }
  });
};

export const createWorkout = async (data: {
  name: string;
  videoUrl?: string;
}) => {
  return await prisma.workout.create({
    data
  });
};

export const updateWorkout = async (
  id: number,
  data: {
    name?: string;
    videoUrl?: string;
  }
) => {
  return await prisma.workout.update({
    where: { id },
    data
  });
};

export const deleteWorkout = async (id: number) => {
  return await prisma.workout.delete({
    where: { id }
  });
};