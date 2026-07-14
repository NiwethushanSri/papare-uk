import Link from "next/link";
import { prisma } from "@/lib/db";
import { sportLabel } from "@/lib/categories";
import DeleteFixtureButton from "./DeleteFixtureButton";

const STATUS_LABELS: Record<string, string> = {
  upcoming: "Upcoming",
  live: "Live",
  full_time: "Full Time",
};

export default async function AdminFixturesPage() {
  const fixtures = await prisma.fixture.findMany({ orderBy: { matchDate: "desc" } });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Fixtures &amp; Scores</h1>
        <Link
          href="/admin/fixtures/new"
          className="bg-red-700 hover:bg-red-600 text-white text-sm font-medium rounded-md px-4 py-2 transition-colors"
        >
          + New Fixture
        </Link>
      </div>

      {fixtures.length === 0 ? (
        <p className="text-neutral-500 text-sm">No fixtures yet.</p>
      ) : (
        <div className="border border-neutral-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-neutral-900 text-neutral-400">
              <tr>
                <th className="text-left font-medium px-4 py-3">Match</th>
                <th className="text-left font-medium px-4 py-3">Sport</th>
                <th className="text-left font-medium px-4 py-3">Score</th>
                <th className="text-left font-medium px-4 py-3">Status</th>
                <th className="text-left font-medium px-4 py-3">Date</th>
                <th className="text-left font-medium px-4 py-3">Visible</th>
                <th className="text-right font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {fixtures.map((fixture) => (
                <tr key={fixture.id} className="hover:bg-neutral-900/50">
                  <td className="px-4 py-3">
                    <p>
                      {fixture.teamAName} <span className="text-neutral-500">vs</span> {fixture.teamBName}
                    </p>
                    {fixture.competition && (
                      <p className="text-xs text-neutral-500">{fixture.competition}</p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-neutral-400">{sportLabel(fixture.sport)}</td>
                  <td className="px-4 py-3 text-neutral-400">
                    {fixture.teamAScore !== null && fixture.teamBScore !== null
                      ? `${fixture.teamAScore} - ${fixture.teamBScore}`
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full border ${
                        fixture.status === "live"
                          ? "bg-red-950 text-red-400 border-red-900"
                          : fixture.status === "full_time"
                            ? "bg-neutral-800 text-neutral-400 border-neutral-700"
                            : "bg-green-950 text-green-400 border-green-900"
                      }`}
                    >
                      {STATUS_LABELS[fixture.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-neutral-400">
                    {fixture.matchDate.toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3 text-neutral-400">{fixture.published ? "Yes" : "No"}</td>
                  <td className="px-4 py-3 text-right space-x-4">
                    <Link href={`/admin/fixtures/${fixture.id}`} className="text-neutral-300 hover:text-white text-sm">
                      Edit
                    </Link>
                    <DeleteFixtureButton id={fixture.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
