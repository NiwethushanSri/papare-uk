import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import FixtureForm from "../FixtureForm";

export default async function EditFixturePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const fixture = await prisma.fixture.findUnique({ where: { id } });

  if (!fixture) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit Fixture</h1>
      <FixtureForm
        initialFixture={{
          id: fixture.id,
          sport: fixture.sport,
          competition: fixture.competition || "",
          teamAName: fixture.teamAName,
          teamBName: fixture.teamBName,
          teamAScore: fixture.teamAScore === null ? "" : String(fixture.teamAScore),
          teamBScore: fixture.teamBScore === null ? "" : String(fixture.teamBScore),
          status: fixture.status,
          matchDate: fixture.matchDate.toISOString(),
          venue: fixture.venue || "",
          published: fixture.published,
        }}
      />
    </div>
  );
}
