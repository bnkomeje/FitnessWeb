import prisma from "../../../config/prisma";

export const getAllFitnessTips = async () => {
  return await prisma.fitnessTip.findMany({
    orderBy: { id: "asc" }
  });
};

export const createFitnessTip = async (data: {
  text: string;
}) => {
  return await prisma.fitnessTip.create({
    data
  });
};

export const updateFitnessTip = async (
  id: number,
  data: {
    text: string;
  }
) => {
  return await prisma.fitnessTip.update({
    where: { id },
    data
  });
};

export const deleteFitnessTip = async (id: number) => {
  return await prisma.fitnessTip.delete({
    where: { id }
  });
};