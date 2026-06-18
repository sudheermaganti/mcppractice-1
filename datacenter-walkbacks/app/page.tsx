"use client";

import { useState, useMemo } from "react";
import { walkbacks } from "@/lib/data";
import WalkbackCard from "@/components/WalkbackCard";
import StatsBar from "@/components/StatsBar";
import FilterBar, { Filters } from "@/components/FilterBar";

const defaultFilters: Filters = {
  region: "All",
  status: "All",
  category: "All",
  search: "",
  sortBy: "date",
};

export default function Home() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);

  const filtered = useMemo(() => {
    let result = [...walkbacks];

    if (filters.region !== "All") {
      result = result.filter((i) => i.region === filters.region);
    }
    if (filters.status !== "All") {
      result = result.filter((i) => i.status === filters.status);
    }
    if (filters.category !== "All") {
      result = result.filter((i) => i.category === filters.category);
    }
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (i) =>
          i.company.toLowerCase().includes(q) ||
          i.city.toLowerCase().includes(q) ||
          i.country.toLowerCase().includes(q) ||
          i.reason.toLowerCase().includes(q) ||
          i.summary.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      switch (filters.sortBy) {
        case "date":
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case "company":
          return a.company.localeCompare(b.company);
        case "capacity":
          return (b.capacityMW ?? 0) - (a.capacityMW ?? 0);
        case "investment":
          return (b.investmentBillions ?? 0) - (a.investmentBillions ?? 0);
        default:
          return 0;
      }
    });

    return result;
  }, [filters]);

  const hasActiveFilters =
    filters.region !== "All" ||
    filters.status !== "All" ||
    filters.category !== "All" ||
    filters.search.trim() !== "";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <h1 className="text-xl font-bold text-gray-900">
                  DC Walkback Tracker
                </h1>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">
                Data center investment reductions, cancellations & delays · US & Europe
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Updated June 2025
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        {/* Stats */}
        <StatsBar items={filtered} />

        {/* Filters */}
        <FilterBar filters={filters} onChange={setFilters} />

        {/* Results header */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filtered.length}</span>{" "}
            of {walkbacks.length} events
          </p>
          {hasActiveFilters && (
            <button
              onClick={() => setFilters(defaultFilters)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
              Clear filters
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((item) => (
              <WalkbackCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-700">No results found</h3>
            <p className="text-sm text-gray-500 mt-1">
              Try adjusting your filters or search query.
            </p>
            <button
              onClick={() => setFilters(defaultFilters)}
              className="mt-4 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center text-xs text-gray-400 py-6 border-t border-gray-200 mt-4">
          Data sourced from public news reports · For informational purposes only ·{" "}
          {new Date().getFullYear()} DC Walkback Tracker
        </footer>
      </main>
    </div>
  );
}
