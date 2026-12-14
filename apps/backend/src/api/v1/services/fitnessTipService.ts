import prisma from "../../../config/prisma";

/**
 * Retrieves general fitness tips and the current user's tips.
 * Guests can only access general fitness tips.
 *
 * @param userId - The authenticated user's database ID.
 * @returns A list of available fitness tips.
 */
export const getAllFitnessTips = async (userId?: number) => {
  return prisma.fitnessTip.findMany({
    where: userId !== undefined
      ? {
          OR: [
            { userId: null },
            { userId }
          ]
        }
      : { userId: null },
    orderBy: { id: "asc" }
  });
};

/**
 * Creates a personal fitness tip for the logged-in user.
 *
 * @param text - The validated fitness tip.
 * @param userId - The owner's database ID.
 * @returns The newly created fitness tip.
 */
export const createFitnessTip = async (
  text: string,
  userId: number
) => {
  return prisma.fitnessTip.create({
    data: {
      text,
      userId
    }
  });
};

/**
 * Updates a fitness tip belonging to the current user.
 * Both the tip ID and owner ID must match.
 *
 * @param id - The fitness tip ID.
 * @param text - The updated fitness tip.
 * @param userId - The owner's database ID.
 * @returns The updated fitness tip.
 */
export const updateFitnessTip = async (
  id: number,
  text: string,
  userId: number
) => {
  return prisma.fitnessTip.update({
    where: {
      id,
      userId
    },
    data: { text }
  });
};

/**
 * Deletes a fitness tip belonging to the current user.
 *
 * @param id - The fitness tip ID.
 * @param userId - The owner's database ID.
 * @returns The deleted fitness tip.
 */
export const deleteFitnessTip = async (
  id: number,
  userId: number
) => {
  return prisma.fitnessTip.delete({
    where: {
      id,
      userId
    }
  });
};