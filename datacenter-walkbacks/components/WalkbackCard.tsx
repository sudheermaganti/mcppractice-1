"use client";

import { Walkback } from "@/lib/data";

const statusColors: Record<string, string> = {
  Cancelled: "bg-red-100 text-red-800 border-red-200",
  Reduced: "bg-orange-100 text-orange-800 border-orange-200",
  Delayed: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Suspended: "bg-purple-100 text-purple-800 border-purple-200",
};

const statusDot: Record<string, string> = {
  Cancelled: "bg-red-500",
  Reduced: "bg-orange-500",
  Delayed: "bg-yellow-500",
  Suspended: "bg-purple-500",
};

const regionFlag: Record<string, string> = {
  US: "🇺🇸",
  Europe: "🇪🇺",
};

const categoryIcon: Record<string, string> = {
  Hyperscaler: "⚡",
  Colocation: "🏢",
  Telecom: "📡",
  Enterprise: "🏛️",
  Utility: "🔌",
};

export default function WalkbackCard({ item }: { item: Walkback }) {
  const formattedDate = new Date(item.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all duration-200 flex flex-col gap-3">
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-base font-bold text-gray-900 truncate">
              {item.company}
            </span>
            {item.ticker && (
              <span className="text-xs font-mono text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                {item.ticker}
              </span>
            )}
            <span className="text-xs text-gray-400">
              {categoryIcon[item.category]} {item.category}
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5 text-sm text-gray-500">
            <span>{regionFlag[item.region]}</span>
            <span>
              {item.city}, {item.country}
            </span>
          </div>
        </div>
        <span
          className={`shrink-0 flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${statusColors[item.status]}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${statusDot[item.status]}`} />
          {item.status}
        </span>
      </div>

      {/* Summary */}
      <p className="text-sm text-gray-700 leading-relaxed">{item.summary}</p>

      {/* Reason chip */}
      <div className="flex items-center gap-1.5">
        <span className="text-xs text-gray-500 font-medium">Reason:</span>
        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
          {item.reason}
        </span>
      </div>

      {/* Metrics */}
      {(item.capacityMW || item.investmentBillions) && (
        <div className="flex gap-4">
          {item.capacityMW && (
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">Capacity</p>
              <p className="text-sm font-semibold text-gray-800">{item.capacityMW} MW</p>
            </div>
          )}
          {item.investmentBillions && (
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">Value</p>
              <p className="text-sm font-semibold text-gray-800">
                ${item.investmentBillions}B
              </p>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-gray-100 text-xs text-gray-400">
        <span>Source: {item.source}</span>
        <span>{formattedDate}</span>
      </div>
    </div>
  );
}
