import prisma from "../../../config/prisma";

/**
 * Finds an existing user or creates a new user using their Clerk ID.
 * @param clerkId - The authenticated user's Clerk ID.
 * @returns The existing or newly created user.
 */
export const getOrCreateUser = async (clerkId: string) => {
  return prisma.user.upsert({
    where: { clerkId },
    update: {},
    create: { clerkId }
  });
};