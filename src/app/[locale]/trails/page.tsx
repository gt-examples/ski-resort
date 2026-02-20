"use client";

import { useState } from "react";
import { T, Num, Branch } from "gt-next";
import { trails, TrailDifficulty } from "@/lib/data";

const difficulties: (TrailDifficulty | "all")[] = [
  "all",
  "beginner",
  "intermediate",
  "advanced",
  "expert",
];

const difficultyColors: Record<TrailDifficulty, string> = {
  beginner: "bg-green-500",
  intermediate: "bg-sky-500",
  advanced: "bg-neutral-100",
  expert: "bg-orange-500",
};

export default function TrailsPage() {
  const [filter, setFilter] = useState<TrailDifficulty | "all">("all");
  const [search, setSearch] = useState("");
  const [groomedOnly, setGroomedOnly] = useState(false);

  const filtered = trails.filter((t) => {
    if (filter !== "all" && t.difficulty !== filter) return false;
    if (groomedOnly && !t.groomed) return false;
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <T>
        <div>
          <h1 className="text-2xl font-bold text-neutral-100">Trail Map</h1>
          <p className="text-sm text-neutral-500 mt-1">
            Browse all trails by difficulty, snow conditions, and grooming status
          </p>
        </div>
      </T>

      {/* Filters */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <T>
              <label className="text-xs text-neutral-500 uppercase tracking-wider block mb-2">
                Search Trails
              </label>
            </T>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-md px-3 py-2 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-sky-500"
              placeholder="Trail name..."
            />
          </div>
          <div>
            <T>
              <label className="text-xs text-neutral-500 uppercase tracking-wider block mb-2">
                Difficulty
              </label>
            </T>
            <div className="flex gap-1 flex-wrap">
              {difficulties.map((d) => (
                <button
                  key={d}
                  onClick={() => setFilter(d)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    filter === d
                      ? "bg-sky-600 text-white"
                      : "bg-neutral-800 text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  <T>
                    <Branch
                      branch={d}
                      all="All"
                      beginner="Beginner"
                      intermediate="Intermediate"
                      advanced="Advanced"
                      expert="Expert"
                    />
                  </T>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setGroomedOnly(!groomedOnly)}
            className={`relative w-9 h-5 rounded-full transition-colors ${
              groomedOnly ? "bg-sky-600" : "bg-neutral-700"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                groomedOnly ? "translate-x-4" : ""
              }`}
            />
          </button>
          <T>
            <span className="text-sm text-neutral-400">Groomed only</span>
          </T>
        </div>
      </div>

      {/* Trail list */}
      <div className="space-y-2">
        {filtered.length === 0 && (
          <T>
            <p className="text-sm text-neutral-500 text-center py-8">
              No trails match your filters.
            </p>
          </T>
        )}
        {filtered.map((trail) => (
          <div
            key={trail.id}
            className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center gap-3"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <span
                className={`w-3 h-3 rounded-full flex-shrink-0 ${difficultyColors[trail.difficulty]}`}
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-neutral-200 truncate">
                  {trail.name}
                </p>
                <p className="text-xs text-neutral-500">
                  <T>
                    <Branch
                      branch={trail.difficulty}
                      beginner="Beginner"
                      intermediate="Intermediate"
                      advanced="Advanced"
                      expert="Expert"
                    />
                  </T>
                </p>
              </div>
            </div>
            <div className="flex gap-4 text-xs text-neutral-400 sm:gap-6">
              <T>
                <div className="text-center">
                  <p className="text-neutral-500">Elevation</p>
                  <p className="font-medium text-neutral-300">
                    <Num>{trail.elevation}</Num> m
                  </p>
                </div>
              </T>
              <T>
                <div className="text-center">
                  <p className="text-neutral-500">Length</p>
                  <p className="font-medium text-neutral-300">
                    <Num options={{ maximumFractionDigits: 1 }}>{trail.lengthKm}</Num> km
                  </p>
                </div>
              </T>
              <T>
                <div className="text-center">
                  <p className="text-neutral-500">Snow Depth</p>
                  <p className="font-medium text-neutral-300">
                    <Num>{trail.snowDepthCm}</Num> cm
                  </p>
                </div>
              </T>
              <div className="text-center">
                <T>
                  <p className="text-neutral-500">Groomed</p>
                </T>
                <p className="font-medium text-neutral-300">
                  <T>
                    <Branch branch={trail.groomed ? "yes" : "no"} yes="Yes" no="No" />
                  </T>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
