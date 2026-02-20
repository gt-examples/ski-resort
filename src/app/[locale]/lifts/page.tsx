"use client";

import { useState } from "react";
import { T, Num, Branch } from "gt-next";
import { lifts, LiftStatus } from "@/lib/data";

const statusFilters: (LiftStatus | "all")[] = ["all", "open", "closed", "wind-hold"];

const statusStyles: Record<LiftStatus, { bg: string; text: string }> = {
  open: { bg: "bg-green-500/10", text: "text-green-400" },
  closed: { bg: "bg-red-500/10", text: "text-red-400" },
  "wind-hold": { bg: "bg-amber-500/10", text: "text-amber-400" },
};

export default function LiftsPage() {
  const [filter, setFilter] = useState<LiftStatus | "all">("all");

  const filtered = lifts.filter(
    (l) => filter === "all" || l.status === filter
  );

  return (
    <div className="space-y-6">
      <T>
        <div>
          <h1 className="text-2xl font-bold text-neutral-100">Lift Status</h1>
          <p className="text-sm text-neutral-500 mt-1">
            Real-time status for all lifts on the mountain
          </p>
        </div>
      </T>

      {/* Summary bar */}
      <div className="grid grid-cols-3 gap-4">
        <T>
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-green-400">
              <Num>{lifts.filter((l) => l.status === "open").length}</Num>
            </p>
            <p className="text-xs text-neutral-500 mt-1">Open</p>
          </div>
        </T>
        <T>
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-amber-400">
              <Num>{lifts.filter((l) => l.status === "wind-hold").length}</Num>
            </p>
            <p className="text-xs text-neutral-500 mt-1">Wind Hold</p>
          </div>
        </T>
        <T>
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-red-400">
              <Num>{lifts.filter((l) => l.status === "closed").length}</Num>
            </p>
            <p className="text-xs text-neutral-500 mt-1">Closed</p>
          </div>
        </T>
      </div>

      {/* Filter */}
      <div className="flex gap-1 flex-wrap">
        {statusFilters.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              filter === s
                ? "bg-sky-600 text-white"
                : "bg-neutral-800 text-neutral-400 hover:text-neutral-200"
            }`}
          >
            <T>
              <Branch branch={s} all="All" open="Open" closed="Closed" wind-hold="Wind Hold" />
            </T>
          </button>
        ))}
      </div>

      {/* Lift cards */}
      <div className="grid sm:grid-cols-2 gap-3">
        {filtered.map((lift) => {
          const style = statusStyles[lift.status];
          return (
            <div
              key={lift.id}
              className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-neutral-200">{lift.name}</p>
                <span
                  className={`px-2 py-0.5 rounded text-xs font-medium ${style.bg} ${style.text}`}
                >
                  <T>
                    <Branch
                      branch={lift.status}
                      open="Open"
                      closed="Closed"
                      wind-hold="Wind Hold"
                    />
                  </T>
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <T>
                  <div>
                    <p className="text-neutral-500">Elevation</p>
                    <p className="text-neutral-300 font-medium">
                      <Num>{lift.elevation}</Num> m
                    </p>
                  </div>
                </T>
                <T>
                  <div>
                    <p className="text-neutral-500">Capacity</p>
                    <p className="text-neutral-300 font-medium">
                      <Num>{lift.capacity}</Num>
                    </p>
                  </div>
                </T>
                <div>
                  <T><p className="text-neutral-500">Wait Time</p></T>
                  <p className="text-neutral-300 font-medium">
                    {lift.waitMinutes > 0 ? (
                      <T><Num>{lift.waitMinutes}</Num> min</T>
                    ) : (
                      "—"
                    )}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
