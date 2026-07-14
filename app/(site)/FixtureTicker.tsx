"use client";

import Link from "next/link";
import { useRef } from "react";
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
  const scrollerRef = useRef<HTMLDivElement>(null);

  if (fixtures.length === 0) return null;

  function scrollByAmount(amount: number) {
    scrollerRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <div className="bg-papare-red">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white text-xs font-bold uppercase tracking-widest">Fixtures &amp; Results</span>
          <Link href="/fixtures" className="text-white/80 hover:text-white text-xs font-semibold uppercase">
            All fixtures →
          </Link>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => scrollByAmount(-240)}
            aria-label="Scroll fixtures left"
            className="hidden sm:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white shadow-md items-center justify-center text-neutral-700 hover:text-papare-red transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div
            ref={scrollerRef}
            className="no-scrollbar flex gap-3 overflow-x-auto -mx-4 px-4 snap-x scroll-smooth"
          >
            {fixtures.map((fixture) => (
              <div key={fixture.id} className="snap-start shrink-0 w-56 bg-white rounded-md p-3 shadow-sm">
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

          <button
            type="button"
            onClick={() => scrollByAmount(240)}
            aria-label="Scroll fixtures right"
            className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white shadow-md items-center justify-center text-neutral-700 hover:text-papare-red transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
