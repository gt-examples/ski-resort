"use client";

import { useState } from "react";
import { T, Num, Branch, Currency } from "gt-next";
import { lessons, TrailDifficulty } from "@/lib/data";

const levels: (TrailDifficulty | "all")[] = [
  "all",
  "beginner",
  "intermediate",
  "advanced",
  "expert",
];

export default function LessonsPage() {
  const [level, setLevel] = useState<TrailDifficulty | "all">("all");
  const [formOpen, setFormOpen] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", participants: "1" });

  const filtered = lessons.filter(
    (l) => level === "all" || l.level === level
  );

  return (
    <div className="space-y-6">
      <T>
        <div>
          <h1 className="text-2xl font-bold text-neutral-100">Ski Lessons</h1>
          <p className="text-sm text-neutral-500 mt-1">
            Group and private lessons for all skill levels
          </p>
        </div>
      </T>

      {/* Level filter */}
      <div className="flex gap-1 flex-wrap">
        {levels.map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              level === l
                ? "bg-sky-600 text-white"
                : "bg-neutral-800 text-neutral-400 hover:text-neutral-200"
            }`}
          >
            <T>
              <Branch
                branch={l}
                all="All Levels"
                beginner="Beginner"
                intermediate="Intermediate"
                advanced="Advanced"
                expert="Expert"
              />
            </T>
          </button>
        ))}
      </div>

      {/* Lessons list */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <T>
            <p className="text-sm text-neutral-500 text-center py-8">
              No lessons available for this level.
            </p>
          </T>
        )}
        {filtered.map((lesson) => (
          <div
            key={lesson.id}
            className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-neutral-200">{lesson.name}</p>
                <div className="flex gap-3 mt-1 text-xs text-neutral-500">
                  <T>
                    <span>
                      <Branch
                        branch={lesson.level}
                        beginner="Beginner"
                        intermediate="Intermediate"
                        advanced="Advanced"
                        expert="Expert"
                      />
                    </span>
                  </T>
                  <T>
                    <span><Num>{lesson.durationHours}</Num> hours</span>
                  </T>
                  <span>{lesson.time}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-bold text-neutral-100">
                    <Currency currency="USD">{lesson.price}</Currency>
                  </p>
                  <p className="text-xs text-neutral-500">
                    <T>
                      <Branch
                        branch={lesson.spotsLeft > 0 ? "available" : "full"}
                        available={<><Num>{lesson.spotsLeft}</Num> spots left</>}
                        full="Full"
                      />
                    </T>
                  </p>
                </div>
                {lesson.spotsLeft > 0 && (
                  <button
                    onClick={() =>
                      setFormOpen(formOpen === lesson.id ? null : lesson.id)
                    }
                    className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium rounded-md transition-colors"
                  >
                    {formOpen === lesson.id ? <T>Cancel</T> : <T>Book</T>}
                  </button>
                )}
              </div>
            </div>

            {/* Booking form */}
            {formOpen === lesson.id && (
              <div className="border-t border-neutral-800 pt-3 space-y-3">
                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <T>
                      <label className="text-xs text-neutral-500 block mb-1">Full Name</label>
                    </T>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-neutral-800 border border-neutral-700 rounded-md px-3 py-1.5 text-sm text-neutral-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <T>
                      <label className="text-xs text-neutral-500 block mb-1">Email</label>
                    </T>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-neutral-800 border border-neutral-700 rounded-md px-3 py-1.5 text-sm text-neutral-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <T>
                      <label className="text-xs text-neutral-500 block mb-1">Participants</label>
                    </T>
                    <select
                      value={formData.participants}
                      onChange={(e) =>
                        setFormData({ ...formData, participants: e.target.value })
                      }
                      className="w-full bg-neutral-800 border border-neutral-700 rounded-md px-3 py-1.5 text-sm text-neutral-200 focus:outline-none focus:border-sky-500"
                    >
                      {Array.from(
                        { length: Math.min(lesson.spotsLeft, 4) },
                        (_, i) => i + 1
                      ).map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <button className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium rounded-md transition-colors">
                  <T>Confirm Booking</T>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
