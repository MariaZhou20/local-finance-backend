-- AlterTable
ALTER TABLE "JobClosingFormIaDetail" 
ADD COLUMN     "rulYearsIsNA" BOOLEAN,
ADD COLUMN     "rulYearsMin" DOUBLE PRECISION,
ADD COLUMN     "rulYearsMax" DOUBLE PRECISION;

UPDATE "JobClosingFormIaDetail" SET "rulYearsIsNA" = FALSE, "rulYearsMax" = "rulYears", "rulYearsMin" = "rulYears";

ALTER TABLE "JobClosingFormIaDetail" DROP COLUMN "rulYears";
