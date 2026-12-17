-- AlterTable
ALTER TABLE "FitnessTip" ADD COLUMN     "userId" INTEGER;

-- CreateIndex
CREATE INDEX "FitnessTip_userId_idx" ON "FitnessTip"("userId");

-- AddForeignKey
ALTER TABLE "FitnessTip" ADD CONSTRAINT "FitnessTip_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
