import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const CATEGORIES: { slug: string; name: string }[] = [
  { slug: "uk_school_sports", name: "UK School Sports" },
  { slug: "uk_club_sports", name: "UK Club Sports" },
  { slug: "sri_lanka_sports", name: "Sri Lanka Sports" },
  { slug: "photography", name: "Photography" },
  { slug: "videos", name: "Videos" },
  { slug: "community_events", name: "Community Events" },
  { slug: "papare_corner", name: "Papare Corner" },
];

async function main() {
  for (const category of CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: category.slug as never },
      update: { name: category.name },
      create: { slug: category.slug as never, name: category.name },
    });
  }
  console.log(`Seeded ${CATEGORIES.length} categories.`);

  const email = process.env.SEED_ADMIN_EMAIL || "admin@papareuk.com";
  const password = process.env.SEED_ADMIN_PASSWORD || "ChangeMe123!";

  const existing = await prisma.adminUser.findFirst();
  if (existing) {
    console.log(`Admin user already exists (${existing.email}), skipping seed.`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.adminUser.create({
    data: { email, passwordHash, name: "Papare UK Admin" },
  });

  console.log(`Seeded default admin user: ${email} / ${password}`);
  console.log("Log in at /admin/login and change this password.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
