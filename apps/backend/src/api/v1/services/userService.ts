import { Prisma } from "@prisma/client";
import prisma from "../../../config/prisma";

/**
 * Finds an existing user or creates a new Clerk user record.
 * Handles simultaneous requests without creating duplicate users.
 *
 * @param clerkId - The authenticated user's Clerk ID.
 * @returns The existing or newly created database user.
 */
export const getOrCreateUser = async (clerkId: string) => {
  try {
    return await prisma.user.upsert({
      where: { clerkId },
      update: {},
      create: { clerkId }
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002" &&
      Array.isArray(error.meta?.target) &&
      error.meta.target.includes("clerkId")
    ) {
      return prisma.user.findUniqueOrThrow({
        where: { clerkId }
      });
    }

    throw error;
  }
};