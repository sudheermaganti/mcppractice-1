"use client";

import { Walkback } from "@/lib/data";

interface StatsBarProps {
  items: Walkback[];
}

export default function StatsBar({ items }: StatsBarProps) {
  const totalMW = items.reduce((s, i) => s + (i.capacityMW ?? 0), 0);
  const totalBn = items.reduce((s, i) => s + (i.investmentBillions ?? 0), 0);

  const byStatus = items.reduce<Record<string, number>>((acc, i) => {
    acc[i.status] = (acc[i.status] ?? 0) + 1;
    return acc;
  }, {});

  const stats = [
    { label: "Total Events", value: items.length, color: "text-blue-600" },
    {
      label: "Cancelled",
      value: byStatus["Cancelled"] ?? 0,
      color: "text-red-600",
    },
    {
      label: "Suspended",
      value: byStatus["Suspended"] ?? 0,
      color: "text-purple-600",
    },
    {
      label: "Delayed",
      value: byStatus["Delayed"] ?? 0,
      color: "text-yellow-600",
    },
    {
      label: "Reduced",
      value: byStatus["Reduced"] ?? 0,
      color: "text-orange-600",
    },
    {
      label: "Capacity Affected",
      value: `${totalMW.toLocaleString()} MW`,
      color: "text-gray-800",
    },
    {
      label: "Value at Risk",
      value: `$${totalBn.toFixed(1)}B`,
      color: "text-gray-800",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-white rounded-lg border border-gray-200 px-4 py-3 text-center"
        >
          <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
          <p className="text-xs text-gray-500 mt-0.5 leading-tight">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
