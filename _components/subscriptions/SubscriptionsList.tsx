"use client";

import { useState } from "react";
import { SubscriptionItem, SubscriptionRow } from "./SubscriptionItem";

const HARDCODED_SUBSCRIPTIONS: SubscriptionRow[] = [
  {
    id: "1",
    name: "ChatGPT Plus",
    icon: <span className="text-sm font-semibold">AI</span>,
    category: "AI & Narzędzia",
    cycleLabel: "co miesiąc",
    cycleSublabel: "(20 USD)",
    nextPaymentLabel: "za 2 dni",
    nextPaymentDate: "(20.12)",
    amountLabel: "89,00 PLN",
    status: "active",
  },
  {
    id: "2",
    name: "Hetzner Cloud",
    icon: <span className="text-sm">☁</span>,
    category: "Chmura & Serwery",
    cycleLabel: "co miesiąc",
    cycleSublabel: "(12 EUR)",
    nextPaymentLabel: "za 5 dni",
    nextPaymentDate: "(23.12)",
    amountLabel: "52,30 PLN",
    status: "active",
  },
  {
    id: "3",
    name: "Spotify Duo",
    icon: <span className="text-sm text-emerald-400">●</span>,
    category: "Rozrywka",
    cycleLabel: "co miesiąc",
    nextPaymentLabel: "—",
    amountLabel: "30,00 PLN",
    status: "paused",
  },
  {
    id: "4",
    name: "GitHub Copilot",
    icon: <span className="text-xs font-mono">&lt;/&gt;</span>,
    category: "AI & Narzędzia",
    cycleLabel: "co rok",
    cycleSublabel: "(100 USD)",
    nextPaymentLabel: "za 11 dni",
    nextPaymentDate: "(29.12)",
    amountLabel: "34,50 PLN",
    amountSublabel: "/mies.",
    status: "active",
  },
  {
    id: "5",
    name: "Netflix Premium",
    icon: <span className="text-sm font-bold text-rose-500">N</span>,
    category: "Rozrywka",
    cycleLabel: "co miesiąc",
    nextPaymentLabel: "za 14 dni",
    nextPaymentDate: "(01.01)",
    amountLabel: "60,00 PLN",
    status: "active",
  },
  {
    id: "6",
    name: "Adobe Creative Cloud",
    icon: <span className="text-sm font-bold text-indigo-400">A</span>,
    category: "Design & Media",
    cycleLabel: "co miesiąc",
    nextPaymentLabel: "za 16 dni",
    nextPaymentDate: "(03.01)",
    amountLabel: "254,90 PLN",
    status: "active",
  },
];

type FilterKey = "all" | "active" | "paused" | "archived";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Wszystkie (15)" },
  { key: "active", label: "Aktywne (12)" },
  { key: "paused", label: "Wstrzymane (2)" },
  { key: "archived", label: "Archiwalne (1)" },
];

export function SubscriptionsList() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const filteredItems =
    filter === "all"
      ? HARDCODED_SUBSCRIPTIONS
      : HARDCODED_SUBSCRIPTIONS.filter((item) => item.status === filter);

  return (
    <section className="w-full h-full min-w-0 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900">
      <div className="px-5 pt-5 pb-4">
        <h2 className="text-base font-semibold text-slate-50">
          Subskrypcje (15)
        </h2>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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

          <div className="flex items-center">
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-400">
              <span>Sortuj:</span>
              <select
                defaultValue="next"
                className="bg-transparent font-medium text-slate-200 focus:outline-none"
              >
                <option value="next" className="bg-slate-900">
                  Najbliższa płatność
                </option>
                <option value="amount" className="bg-slate-900">
                  Kwota
                </option>
                <option value="name" className="bg-slate-900">
                  Nazwa
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-190 border-collapse text-left">
          <thead>
            <tr className="border-y border-slate-800/80 bg-slate-800 text-xs font-medium text-slate-400">
              <th className="px-5 py-3">Nazwa</th>
              <th className="px-4 py-3">Kategoria</th>
              <th className="px-4 py-3">Cykl</th>
              <th className="px-4 py-3">Kolejna płatność</th>
              <th className="px-4 py-3">Kwota</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-5 py-3 text-right">Akcje</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => (
              <SubscriptionItem key={item.id} item={item} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
