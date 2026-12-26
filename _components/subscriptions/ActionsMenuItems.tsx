import type { SubscriptionStatus } from "@/_types/subscriptions";
import ActionButton from "./ActionButton";

interface RowActionsMenuItemsProps {
  status: SubscriptionStatus;
  isPending: boolean;
  onCancelToggle: () => void;
  onArchiveToggle: () => void;
  onDelete: () => void;
}

const itemBase =
  "flex w-full cursor-pointer items-center rounded-lg px-3 py-1.5 text-left text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40";

export default function RowActionsMenuItems({
  status,
  isPending,
  onCancelToggle,
  onArchiveToggle,
  onDelete,
}: RowActionsMenuItemsProps) {
  const isCancelled = status === "cancelled";
  const isArchived = status === "archived";

  return (
    <>
      <ActionButton
        styles={`${itemBase} text-amber-300 hover:bg-slate-800`}
        isDisabled={isPending || isArchived}
        action={onCancelToggle}
      >
        {isCancelled ? "Uncancel" : "Cancel"}
      </ActionButton>

      <ActionButton
        styles={`${itemBase} text-slate-200 hover:bg-slate-800`}
        isDisabled={isPending}
        action={onArchiveToggle}
      >
        {isArchived ? "Unarchive" : "Archive"}
      </ActionButton>

      <ActionButton
        styles={`${itemBase} text-rose-400 hover:bg-rose-500/10`}
        isDisabled={isPending}
        action={onDelete}
      >
        {isPending ? "Deleting..." : "Delete"}
      </ActionButton>
    </>
  );
}
