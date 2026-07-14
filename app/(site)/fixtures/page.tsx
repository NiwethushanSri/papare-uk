import { prisma } from "@/lib/db";
import { sportLabel } from "@/lib/categories";

function resultLabel(teamAName: string, teamBName: string, a: number | null, b: number | null) {
  if (a === null || b === null) return null;
  if (a > b) return `${teamAName} won`;
  if (b > a) return `${teamBName} won`;
  return "Draw";
}

function FixtureRow({
  fixture,
}: {
  fixture: {
    id: string;
    sport: string;
    competition: string | null;
    teamAName: string;
    teamBName: string;
    teamAScore: number | null;
    teamBScore: number | null;
    status: string;
    matchDate: Date;
    venue: string | null;
  };
}) {
  const result = resultLabel(fixture.teamAName, fixture.teamBName, fixture.teamAScore, fixture.teamBScore);

  return (
    <div className="border border-neutral-200 rounded-lg p-4 flex items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 text-xs text-neutral-500 mb-1">
          <span className="font-semibold uppercase text-papare-red">{sportLabel(fixture.sport)}</span>
          {fixture.competition && <span>· {fixture.competition}</span>}
        </div>
        <p className="font-bold text-neutral-900">
          {fixture.teamAName}
          {fixture.teamAScore !== null && <span className="text-neutral-500"> {fixture.teamAScore}</span>} vs{" "}
          {fixture.teamBName}
          {fixture.teamBScore !== null && <span className="text-neutral-500"> {fixture.teamBScore}</span>}
        </p>
        <p className="text-xs text-neutral-400 mt-1">
          {new Date(fixture.matchDate).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
          {fixture.venue ? ` · ${fixture.venue}` : ""}
        </p>
      </div>
      <span
        className={`text-xs font-bold uppercase px-3 py-1.5 rounded-full shrink-0 ${
          fixture.status === "live"
            ? "bg-red-50 text-red-600"
            : fixture.status === "full_time"
              ? "bg-neutral-100 text-neutral-600"
              : "bg-green-50 text-green-700"
        }`}
      >
        {fixture.status === "live" ? "Live" : result || "Upcoming"}
      </span>
    </div>
  );
}

export default async function FixturesPage() {
  const [upcoming, results] = await Promise.all([
    prisma.fixture.findMany({
      where: { published: true, status: { in: ["upcoming", "live"] } },
      orderBy: { matchDate: "asc" },
    }),
    prisma.fixture.findMany({
      where: { published: true, status: "full_time" },
      orderBy: { matchDate: "desc" },
    }),
  ]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold mb-8">Fixtures &amp; Results</h1>

      <section className="mb-12">
        <h2 className="text-lg font-extrabold uppercase tracking-wide border-l-4 border-papare-red pl-3 mb-4">
          Upcoming
        </h2>
        {upcoming.length === 0 ? (
          <p className="text-neutral-500 text-sm">No upcoming fixtures scheduled.</p>
        ) : (
          <div className="space-y-3">
            {upcoming.map((fixture) => (
              <FixtureRow key={fixture.id} fixture={fixture} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-lg font-extrabold uppercase tracking-wide border-l-4 border-papare-red pl-3 mb-4">
          Results
        </h2>
        {results.length === 0 ? (
          <p className="text-neutral-500 text-sm">No results yet.</p>
        ) : (
          <div className="space-y-3">
            {results.map((fixture) => (
              <FixtureRow key={fixture.id} fixture={fixture} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
