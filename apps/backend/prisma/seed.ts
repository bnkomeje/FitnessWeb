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
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });