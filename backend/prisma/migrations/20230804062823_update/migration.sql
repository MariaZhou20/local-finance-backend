-- CreateEnum
CREATE TYPE "EmploymentStatus" AS ENUM ('Active', 'Terminated', 'Under_Probation');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "employmentStatus" "EmploymentStatus",
ADD COLUMN     "positionLevel" INTEGER;
/*
  Warnings:

  - Made the column `employmentStatus` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `positionLevel` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "User" ALTER COLUMN "employmentStatus" SET NOT NULL,
ALTER COLUMN "positionLevel" SET NOT NULL;
