/// <reference types="node" />
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const workouts = [
    {
      name: "Running",
      videoUrl: "https://www.youtube.com/watch?v=c1mBu4tK90k&t=423s"
    },
    {
      name: "Push-ups",
      videoUrl: "https://www.youtube.com/watch?v=tWjBnQX3if0"
    },
    {
      name: "Squats",
      videoUrl: "https://www.youtube.com/watch?v=4KmY44Xsg2w"
    },
    {
      name: "Walking",
      videoUrl: "https://www.youtube.com/watch?v=enYITYwvPAQ"
    }
  ];

  const count = await prisma.workout.count();

  if (count === 0) {
    await prisma.workout.createMany({
      data: workouts
    });

    console.log("Workouts seeded successfully!");
  } else {
    console.log("Database already contains workouts.");
  }

    const fitnessTips = [
    { text: "Stay hydrated throughout the day" },
    { text: "Warm up before exercising" },
    { text: "Get enough sleep every night" },
    { text: "Exercise regularly" },
    { text: "Eat healthy and balanced meals" },
    { text: "Take rest days between workouts" },
    { text: "Stretch after exercising" },
    { text: "Start with light exercises" },
    { text: "Set realistic fitness goals" },
    { text: "Stay consistent with your workouts" }
  ];

  const tipCount = await prisma.fitnessTip.count();

  if (tipCount === 0) {
    await prisma.fitnessTip.createMany({
      data: fitnessTips
    });

    console.log("Fitness tips seeded successfully!");
  } else {
    console.log("Database already contains fitness tips.");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });