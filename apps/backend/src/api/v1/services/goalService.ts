import prisma from "../../../config/prisma";

export const getAllGoals = async () => {
  return await prisma.goal.findMany({
    orderBy: { id: "asc" }
  });
};

export const createGoal = async (data: {
  text: string;
}) => {
  return await prisma.goal.create({
    data
  });
};

export const deleteGoal = async (id: number) => {
  return await prisma.goal.delete({
    where: { id }
  });
};