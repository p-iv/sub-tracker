import { SubscriptionRow, SubscriptionStatus } from "@/_types/subscriptions";
import { formatDate, formatDaysUntilPayment } from "@/_utils/dateFormat";
import { ReactNode } from "react";
import PauseButton from "./PauseButton";

const STATUS_STYLES: Record<
  SubscriptionStatus,
  { label: string; className: string }
> = {
  active: {
    label: "Active",
    className: "bg-teal-500/15 text-teal-400 border border-teal-500/20",
  },
  paused: {
    label: "Paused",
    className: "bg-slate-700/40 text-slate-300 border border-slate-600/40",
  },
  archived: {
    label: "Archived",
    className: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
  },
};

interface SubscriptionItemProps {
  item: SubscriptionRow;
  children?: ReactNode;
}

export default function SubscriptionItem({
  item,
  children,
}: SubscriptionItemProps) {
  const statusStyle = STATUS_STYLES[item.status];
  const isPaused = item.status === "paused";
  const isArchived = item.status === "archived";
  const status = item.status as SubscriptionStatus;

  const formatedAmount = (item.amount_minor / 100).toFixed(2);
  const nextPayment = formatDaysUntilPayment(item.next_billing_date);
  const formatedDate = formatDate(item.next_billing_date);

  return (
    <tr className="border-b border-slate-800/80 transition-colors hover:bg-slate-800/30 last:border-b-0">
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/70 text-slate-200">
            icon
          </div>
          <span className="text-sm font-medium text-white whitespace-nowrap">
            {item.name}
          </span>
        </div>
      </td>

      <td className="px-4 py-4 text-sm text-slate-300 whitespace-nowrap">
        {item.category}
      </td>

      <td className="px-4 py-4 text-sm text-slate-300 whitespace-nowrap">
        {item.billing_cycle.toString()}
      </td>

      <td className="px-4 py-4">
        <div className="text-sm text-slate-200 whitespace-nowrap">
          {isArchived || isPaused ? "-" : nextPayment}
        </div>
        {item.next_billing_date && (
          <div className="text-xs text-slate-400 whitespace-nowrap">
            {isArchived || isPaused ? " " : formatedDate}
          </div>
        )}
      </td>

      <td className="px-4 py-4">
        <div className="text-sm font-semibold text-white whitespace-nowrap">
          {formatedAmount} {item.currency}
        </div>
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
            Edit
          </button>
          <PauseButton isPaused={isPaused} status={status} id={item.id} />
          <button
            type="button"
            className="rounded-lg px-2 py-1.5 text-sm text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            •••
          </button>
        </div>
      </td>
    </tr>
  );
}
