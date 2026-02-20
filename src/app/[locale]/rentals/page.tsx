"use client";

import { useState } from "react";
import { T, Num, Branch, Currency } from "gt-next";
import { rentalItems, RentalItem } from "@/lib/data";

type Category = RentalItem["category"] | "all";
const categories: Category[] = ["all", "ski", "snowboard", "clothing", "accessories"];

export default function RentalsPage() {
  const [category, setCategory] = useState<Category>("all");
  const [search, setSearch] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [selectedSize, setSelectedSize] = useState<Record<string, string>>({});

  const filtered = rentalItems.filter((r) => {
    if (category !== "all" && r.category !== category) return false;
    if (availableOnly && !r.available) return false;
    if (search && !r.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <T>
        <div>
          <h1 className="text-2xl font-bold text-neutral-100">Equipment Rentals</h1>
          <p className="text-sm text-neutral-500 mt-1">
            Browse and reserve ski and snowboard equipment, clothing, and accessories
          </p>
        </div>
      </T>

      {/* Filters */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <T>
              <label className="text-xs text-neutral-500 uppercase tracking-wider block mb-2">
                Search Equipment
              </label>
            </T>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-md px-3 py-2 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-sky-500"
              placeholder="Equipment name..."
            />
          </div>
          <div>
            <T>
              <label className="text-xs text-neutral-500 uppercase tracking-wider block mb-2">
                Category
              </label>
            </T>
            <div className="flex gap-1 flex-wrap">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    category === c
                      ? "bg-sky-600 text-white"
                      : "bg-neutral-800 text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  <T>
                    <Branch
                      branch={c}
                      all="All"
                      ski="Ski"
                      snowboard="Snowboard"
                      clothing="Clothing"
                      accessories="Accessories"
                    />
                  </T>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAvailableOnly(!availableOnly)}
            className={`relative w-9 h-5 rounded-full transition-colors ${
              availableOnly ? "bg-sky-600" : "bg-neutral-700"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                availableOnly ? "translate-x-4" : ""
              }`}
            />
          </button>
          <T>
            <span className="text-sm text-neutral-400">Available only</span>
          </T>
        </div>
      </div>

      {/* Items */}
      <div className="grid sm:grid-cols-2 gap-3">
        {filtered.length === 0 && (
          <T>
            <p className="text-sm text-neutral-500 text-center py-8 col-span-2">
              No equipment matches your filters.
            </p>
          </T>
        )}
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-200">{item.name}</p>
                <p className="text-xs text-neutral-500 mt-0.5">
                  <T>
                    <Branch
                      branch={item.category}
                      ski="Ski"
                      snowboard="Snowboard"
                      clothing="Clothing"
                      accessories="Accessories"
                    />
                  </T>
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-neutral-100">
                  <Currency currency="USD">{item.pricePerDay}</Currency>
                </p>
                <T>
                  <p className="text-xs text-neutral-500">per day</p>
                </T>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <T>
                  <p className="text-xs text-neutral-500 mb-1">Size</p>
                </T>
                <div className="flex gap-1 flex-wrap">
                  {item.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() =>
                        setSelectedSize((prev) => ({ ...prev, [item.id]: size }))
                      }
                      className={`px-2 py-0.5 rounded text-xs transition-colors ${
                        selectedSize[item.id] === size
                          ? "bg-sky-600 text-white"
                          : "bg-neutral-800 text-neutral-400 hover:text-neutral-200"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded text-xs font-medium ${
                  item.available
                    ? "bg-green-500/10 text-green-400"
                    : "bg-red-500/10 text-red-400"
                }`}
              >
                <T>
                  <Branch
                    branch={item.available ? "available" : "unavailable"}
                    available="Available"
                    unavailable="Unavailable"
                  />
                </T>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
