-- CreateEnum
CREATE TYPE "Sport" AS ENUM ('cricket', 'rugby', 'football', 'netball', 'athletics', 'hockey', 'basketball', 'other');

-- AlterTable
ALTER TABLE "Post" ADD COLUMN     "sport" "Sport";
