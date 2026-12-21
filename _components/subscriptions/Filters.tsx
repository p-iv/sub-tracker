"use client";

import { useState } from "react";

type SubscriptionStatus = "all" | "active" | "paused" | "archived";

const FILTERS: { key: SubscriptionStatus; label: string }[] = [
  { key: "all", label: "Wszystkie (15)" },
  { key: "active", label: "Aktywne (12)" },
  { key: "paused", label: "Wstrzymane (2)" },
  { key: "archived", label: "Archiwalne (1)" },
];

export default function Filters() {
  const [filter, setFilter] = useState<SubscriptionStatus>("all");
  return (
    <div className="flex flex-wrap items-center gap-2">
      {FILTERS.map((tab) => {
        const isActive = filter === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              isActive
                ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40"
                : "bg-slate-900/60 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-slate-50"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
