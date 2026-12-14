import prisma from "../../../config/prisma";

export const getOrCreateUser = async (clerkId: string) => {
  return prisma.user.upsert({
    where: { clerkId },
    update: {},
    create: { clerkId }
  });
};