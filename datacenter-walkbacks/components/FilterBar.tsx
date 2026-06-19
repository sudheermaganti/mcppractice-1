"use client";

import { Region, Status, Category } from "@/lib/data";

export interface Filters {
  region: Region | "All";
  status: Status | "All";
  category: Category | "All";
  search: string;
  sortBy: "date" | "capacity" | "investment" | "company";
}

interface FilterBarProps {
  filters: Filters;
  onChange: (f: Filters) => void;
}

const regions: Array<Region | "All"> = ["All", "US", "Europe"];
const statuses: Array<Status | "All"> = [
  "All",
  "Cancelled",
  "Suspended",
  "Delayed",
  "Reduced",
];
const categories: Array<Category | "All"> = [
  "All",
  "Hyperscaler",
  "Colocation",
  "Telecom",
  "Enterprise",
];

const regionFlag: Record<string, string> = {
  All: "🌍",
  US: "🇺🇸",
  Europe: "🇪🇺",
};

export default function FilterBar({ filters, onChange }: FilterBarProps) {
  const set = <K extends keyof Filters>(key: K, val: Filters[K]) =>
    onChange({ ...filters, [key]: val });

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col gap-4">
      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search company, city, reason…"
          value={filters.search}
          onChange={(e) => set("search", e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex flex-wrap gap-4">
        {/* Region */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Region
          </label>
          <div className="flex gap-1.5">
            {regions.map((r) => (
              <button
                key={r}
                onClick={() => set("region", r)}
                className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                  filters.region === r
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                }`}
              >
                {regionFlag[r]} {r}
              </button>
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Status
          </label>
          <div className="flex flex-wrap gap-1.5">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => set("status", s)}
                className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                  filters.status === s
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Category
          </label>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => set("category", c)}
                className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                  filters.category === c
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div className="flex flex-col gap-1 ml-auto">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) =>
              set("sortBy", e.target.value as Filters["sortBy"])
            }
            className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="date">Latest Date</option>
            <option value="company">Company</option>
            <option value="capacity">Capacity (MW)</option>
            <option value="investment">Investment ($)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
