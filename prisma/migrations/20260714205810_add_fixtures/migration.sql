-- CreateEnum
CREATE TYPE "FixtureStatus" AS ENUM ('upcoming', 'live', 'full_time');

-- CreateTable
CREATE TABLE "Fixture" (
    "id" TEXT NOT NULL,
    "sport" "Sport" NOT NULL,
    "competition" TEXT,
    "teamAName" TEXT NOT NULL,
    "teamBName" TEXT NOT NULL,
    "teamAScore" INTEGER,
    "teamBScore" INTEGER,
    "status" "FixtureStatus" NOT NULL DEFAULT 'upcoming',
    "matchDate" TIMESTAMP(3) NOT NULL,
    "venue" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Fixture_pkey" PRIMARY KEY ("id")
);
