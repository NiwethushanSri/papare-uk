import Link from "next/link";
import { sportLabel } from "@/lib/categories";

type FixtureData = {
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

function resultLabel(fixture: FixtureData) {
  if (fixture.status !== "full_time" || fixture.teamAScore === null || fixture.teamBScore === null) {
    return null;
  }
  if (fixture.teamAScore > fixture.teamBScore) return `${fixture.teamAName.toUpperCase()} WON`;
  if (fixture.teamBScore > fixture.teamAScore) return `${fixture.teamBName.toUpperCase()} WON`;
  return "DRAW";
}

export default function FixtureTicker({ fixtures }: { fixtures: FixtureData[] }) {
  if (fixtures.length === 0) return null;

  return (
    <div className="bg-papare-red">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white text-xs font-bold uppercase tracking-widest">Fixtures &amp; Results</span>
          <Link href="/fixtures" className="text-white/80 hover:text-white text-xs font-semibold uppercase">
            All fixtures →
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4 snap-x">
          {fixtures.map((fixture) => (
            <div
              key={fixture.id}
              className="snap-start shrink-0 w-56 bg-white rounded-md p-3 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wide ${
                    fixture.status === "live"
                      ? "text-red-600"
                      : fixture.status === "full_time"
                        ? "text-neutral-500"
                        : "text-green-700"
                  }`}
                >
                  {fixture.status === "live" ? "Live" : fixture.status === "full_time" ? "Full Time" : "Upcoming"}
                </span>
                <span className="text-[10px] font-semibold uppercase text-neutral-400">
                  {fixture.competition || sportLabel(fixture.sport)}
                </span>
              </div>

              <div className="space-y-1 text-sm font-semibold text-neutral-900">
                <div className="flex items-center justify-between">
                  <span className="truncate">{fixture.teamAName}</span>
                  {fixture.teamAScore !== null && <span>{fixture.teamAScore}</span>}
                </div>
                <div className="flex items-center justify-between">
                  <span className="truncate">{fixture.teamBName}</span>
                  {fixture.teamBScore !== null && <span>{fixture.teamBScore}</span>}
                </div>
              </div>

              <p className="text-[11px] text-neutral-400 mt-2">
                {resultLabel(fixture) || (
                  <>
                    {new Date(fixture.matchDate).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                    })}
                    {fixture.venue ? ` · ${fixture.venue}` : ""}
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
