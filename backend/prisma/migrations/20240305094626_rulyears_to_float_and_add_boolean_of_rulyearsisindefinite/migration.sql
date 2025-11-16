-- AlterTable
ALTER TABLE "JobClosingFormIaDetail" ADD COLUMN     "rulYearsIsIndefinite" BOOLEAN,
ALTER COLUMN "rulYears" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "JobClosingFormIntangibleAssest" ADD COLUMN     "rulYearsIsIndefinite" BOOLEAN,
ALTER COLUMN "rulYears" SET DATA TYPE DOUBLE PRECISION;
