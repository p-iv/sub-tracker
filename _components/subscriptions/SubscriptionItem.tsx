import { ReactNode } from "react";

export type SubscriptionStatus = "active" | "paused" | "archived";

export interface SubscriptionRow {
  id: string;
  name: string;
  icon: ReactNode;
  category: string;
  cycleLabel: string;
  cycleSublabel?: string;
  nextPaymentLabel: string;
  nextPaymentDate?: string;
  amountLabel: string;
  amountSublabel?: string;
  status: SubscriptionStatus;
}

const STATUS_STYLES: Record<
  SubscriptionStatus,
  { label: string; className: string }
> = {
  active: {
    label: "Aktywna",
    className: "bg-teal-500/15 text-teal-400 border border-teal-500/20",
  },
  paused: {
    label: "Wstrzymana",
    className: "bg-slate-700/40 text-slate-300 border border-slate-600/40",
  },
  archived: {
    label: "Archiwalna",
    className: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
  },
};

export function SubscriptionItem({ item }: { item: SubscriptionRow }) {
  const statusStyle = STATUS_STYLES[item.status];
  const isPaused = item.status === "paused";

  return (
    <tr className="border-b border-slate-800/80 transition-colors hover:bg-slate-800/30 last:border-b-0">
      {/* Nazwa + ikona */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/70 text-slate-200">
            {item.icon}
          </div>
          <span className="text-sm font-medium text-white whitespace-nowrap">
            {item.name}
          </span>
        </div>
      </td>

      {/* Kategoria */}
      <td className="px-4 py-4 text-sm text-slate-300 whitespace-nowrap">
        {item.category}
      </td>

      {/* Cykl */}
      <td className="px-4 py-4">
        <div className="text-sm text-slate-200 whitespace-nowrap">
          {item.cycleLabel}
        </div>
        {item.cycleSublabel && (
          <div className="text-xs text-slate-400 whitespace-nowrap">
            {item.cycleSublabel}
          </div>
        )}
      </td>

      {/* Kolejna płatność */}
      <td className="px-4 py-4">
        <div className="text-sm text-slate-200 whitespace-nowrap">
          {item.nextPaymentLabel}
        </div>
        {item.nextPaymentDate && (
          <div className="text-xs text-slate-400 whitespace-nowrap">
            {item.nextPaymentDate}
          </div>
        )}
      </td>

      {/* Kwota */}
      <td className="px-4 py-4">
        <div className="text-sm font-semibold text-white whitespace-nowrap">
          {item.amountLabel}
        </div>
        {item.amountSublabel && (
          <div className="text-xs text-slate-400 whitespace-nowrap">
            {item.amountSublabel}
          </div>
        )}
      </td>

      <td className="px-4 py-4">
        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${statusStyle.className}`}
        >
          {statusStyle.label}
        </span>
      </td>

      <td className="px-5 py-4 text-right">
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            className="rounded-lg border border-slate-700/80 bg-slate-800/50 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700/70"
          >
            Edytuj
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-700/80 bg-slate-800/50 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700/70"
          >
            {isPaused ? "Wznów" : "Pauza"}
          </button>
          <button
            type="button"
            aria-label="Więcej opcji"
            className="rounded-lg px-2 py-1.5 text-sm text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            •••
          </button>
        </div>
      </td>
    </tr>
  );
}
