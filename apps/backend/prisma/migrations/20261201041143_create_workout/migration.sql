-- CreateTable
CREATE TABLE "Workout" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "videoUrl" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "Workout_pkey" PRIMARY KEY ("id")
);
