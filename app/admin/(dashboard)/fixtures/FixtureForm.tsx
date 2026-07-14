"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SPORT_OPTIONS } from "@/lib/categories";

type FixtureData = {
  id?: string;
  sport: string;
  competition: string;
  teamAName: string;
  teamBName: string;
  teamAScore: string;
  teamBScore: string;
  status: string;
  matchDate: string;
  venue: string;
  published: boolean;
};

const STATUS_OPTIONS = [
  { value: "upcoming", label: "Upcoming" },
  { value: "live", label: "Live" },
  { value: "full_time", label: "Full Time" },
];

function toDatetimeLocal(value: string) {
  if (!value) return "";
  const d = new Date(value);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function FixtureForm({ initialFixture }: { initialFixture?: FixtureData }) {
  const router = useRouter();
  const isEdit = Boolean(initialFixture?.id);

  const [sport, setSport] = useState(initialFixture?.sport || "cricket");
  const [competition, setCompetition] = useState(initialFixture?.competition || "");
  const [teamAName, setTeamAName] = useState(initialFixture?.teamAName || "");
  const [teamBName, setTeamBName] = useState(initialFixture?.teamBName || "");
  const [teamAScore, setTeamAScore] = useState(initialFixture?.teamAScore || "");
  const [teamBScore, setTeamBScore] = useState(initialFixture?.teamBScore || "");
  const [status, setStatus] = useState(initialFixture?.status || "upcoming");
  const [matchDate, setMatchDate] = useState(toDatetimeLocal(initialFixture?.matchDate || ""));
  const [venue, setVenue] = useState(initialFixture?.venue || "");
  const [published, setPublished] = useState(initialFixture?.published ?? true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = {
      sport,
      competition: competition || null,
      teamAName,
      teamBName,
      teamAScore: teamAScore === "" ? null : Number(teamAScore),
      teamBScore: teamBScore === "" ? null : Number(teamBScore),
      status,
      matchDate: new Date(matchDate).toISOString(),
      venue: venue || null,
      published,
    };

    const res = await fetch(
      isEdit ? `/api/admin/fixtures/${initialFixture!.id}` : "/api/admin/fixtures",
      {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    setSaving(false);

    if (!res.ok) {
      setError("Failed to save fixture. Check the fields and try again.");
      return;
    }

    router.push("/admin/fixtures");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
      {error && (
        <p className="text-sm text-red-500 bg-red-950/50 border border-red-900 rounded-md px-3 py-2">
          {error}
        </p>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-neutral-300 mb-1">Sport</label>
          <select
            value={sport}
            onChange={(e) => setSport(e.target.value)}
            className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          >
            {SPORT_OPTIONS.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.label}
              </option>
            ))}
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-neutral-300 mb-1">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Competition (optional)</label>
        <input
          value={competition}
          onChange={(e) => setCompetition(e.target.value)}
          placeholder="e.g. Bradby Shield - 1st Leg"
          className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-neutral-300 mb-1">Team A name</label>
          <input
            required
            value={teamAName}
            onChange={(e) => setTeamAName(e.target.value)}
            placeholder="e.g. Royal College"
            className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
        <div>
          <label className="block text-sm text-neutral-300 mb-1">Team A score</label>
          <input
            type="number"
            value={teamAScore}
            onChange={(e) => setTeamAScore(e.target.value)}
            placeholder="Leave blank if not started"
            className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-neutral-300 mb-1">Team B name</label>
          <input
            required
            value={teamBName}
            onChange={(e) => setTeamBName(e.target.value)}
            placeholder="e.g. Trinity College"
            className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
        <div>
          <label className="block text-sm text-neutral-300 mb-1">Team B score</label>
          <input
            type="number"
            value={teamBScore}
            onChange={(e) => setTeamBScore(e.target.value)}
            placeholder="Leave blank if not started"
            className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-neutral-300 mb-1">Match date &amp; time</label>
          <input
            required
            type="datetime-local"
            value={matchDate}
            onChange={(e) => setMatchDate(e.target.value)}
            className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
        <div>
          <label className="block text-sm text-neutral-300 mb-1">Venue (optional)</label>
          <input
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-neutral-300">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
          className="rounded border-neutral-700 bg-neutral-800"
        />
        Published (visible on the public site)
      </label>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white text-sm font-medium rounded-md px-4 py-2 transition-colors"
        >
          {saving ? "Saving..." : isEdit ? "Save changes" : "Create fixture"}
        </button>
      </div>
    </form>
  );
}
