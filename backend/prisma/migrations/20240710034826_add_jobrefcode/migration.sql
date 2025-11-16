-- CreateTable
CREATE TABLE "JobRefCode" (
    "id" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "companyName" "CompanyName" NOT NULL,

    CONSTRAINT "JobRefCode_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "JobRefCode_year_companyName_key" ON "JobRefCode"("year", "companyName");
