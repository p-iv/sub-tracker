import { SubscriptionRow, SubscriptionStatus } from "@/_types/subscriptions";
import { formatDate, formatDaysUntilPayment } from "@/_utils/dateFormat";
import { ReactNode } from "react";
import PauseButton from "./PauseButton";
import ActionsMenu from "./ActionsMenu";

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
  const isCancelled = item.status === "cancelled";
  const isInactiveBilling = isArchived || isPaused || isCancelled;
  const status = item.status as SubscriptionStatus;

  const formatedAmount = (item.amount_minor / 100).toFixed(2);
  const nextPayment = formatDaysUntilPayment(item.next_billing_date);
  const formatedDate = formatDate(item.next_billing_date);

  return (
    <tr className="h-20 border-b border-slate-800/80 transition-colors hover:bg-slate-800/30 last:border-b-0">
      <td className="h-full min-w-0 overflow-hidden px-4 align-middle sm:px-5">
        <div className="flex h-full min-w-0 items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/70 text-xs text-slate-200">
            icon
          </div>
          <span className="min-w-0 truncate text-sm font-medium text-white">
            {item.name}
          </span>
        </div>
      </td>

      <td className="h-full min-w-0 overflow-hidden px-3 align-middle text-sm text-slate-300 sm:px-4">
        <span className="block truncate">{item.category}</span>
      </td>

      <td className="h-full min-w-0 overflow-hidden px-3 align-middle text-sm text-slate-300 sm:px-4">
        <span className="block truncate">{item.billing_cycle.toString()}</span>
      </td>

      <td className="h-full min-w-0 overflow-hidden px-3 align-middle sm:px-4">
        <div className="flex min-w-0 flex-col justify-center">
          <div className="truncate text-sm leading-5 text-slate-200">
            {isInactiveBilling ? "-" : nextPayment}
          </div>
          <div className="h-4 truncate text-xs leading-4 text-slate-400">
            {isInactiveBilling ? "" : formatedDate}
          </div>
        </div>
      </td>

      <td className="h-full min-w-0 overflow-hidden px-3 align-middle sm:px-4">
        <div className="truncate text-sm font-semibold text-white">
          {formatedAmount} {item.currency}
        </div>
      </td>

      <td className="h-full min-w-0 overflow-hidden px-3 align-middle sm:px-4">
        <span
          className={`inline-flex h-7 w-24 items-center justify-center rounded-full px-3 text-xs font-medium whitespace-nowrap ${statusStyle.className}`}
        >
          {statusStyle.label}
        </span>
      </td>

      <td className="h-full px-4 align-middle text-right sm:px-5">
        <div className="flex h-full items-center justify-end gap-2 whitespace-nowrap">
          <button
            type="button"
            className="h-8 shrink-0 rounded-lg border border-slate-700/80 bg-slate-800/50 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700/70"
          >
            Edit
          </button>
          <div className="shrink-0">
            <PauseButton isPaused={isPaused} status={status} id={item.id} />
          </div>
          <div className="shrink-0">
            <ActionsMenu status={status} id={item.id} />
          </div>
        </div>
      </td>
    </tr>
  );
}
