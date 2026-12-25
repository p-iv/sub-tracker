"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import {
  toggleSubscriptionArchivizationAction,
  toggleSubscriptionCancellationAction,
  deleteSubscriptionAction,
} from "@/_lib/actions";
import type { SubscriptionStatus } from "@/_types/subscriptions";
import ActionButton from "./ActionButton";

interface RowActionsMenuProps {
  id: string;
  status: SubscriptionStatus;
}

export default function RowActionsMenu({ id, status }: RowActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);
  const isCancelled = status === "cancelled";
  const isArchived = status === "archived";

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const runAction = (
    action: (
      subscriptionId: string,
    ) => Promise<{ ok: boolean; error?: string }>,
    needsConfirm = false,
  ) => {
    if (
      needsConfirm &&
      !window.confirm("Delete this subscription permanently?")
    ) {
      return;
    }

    setError(null);
    startTransition(async () => {
      const result = await action(id);
      if (!result.ok) {
        setError(result.error ?? "Action failed.");
        return;
      }
      setOpen(false);
    });
  };

  return (
    <div ref={containerRef} className="relative inline-flex flex-col items-end">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="More actions"
        disabled={isPending}
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-lg px-2 py-1.5 text-sm text-slate-400 transition-colors hover:bg-slate-800 hover:text-white disabled:opacity-50"
      >
        •••
      </button>

      {open && (
        <div
          role="menu"
          className="absolute top-full right-0 z-30 mt-1.5 w-36 rounded-xl border border-slate-700/80 bg-slate-900 p-1 shadow-xl"
        >
          <ActionButton
            styles="flex w-full items-center rounded-lg px-3 py-1.5 text-left text-xs font-medium text-amber-300 transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            isDisabled={isPending || isArchived}
            action={() => runAction(toggleSubscriptionCancellationAction)}
          >
            {isCancelled ? "Uncancel" : "Cancel"}
          </ActionButton>
          <ActionButton
            styles="flex w-full items-center rounded-lg px-3 py-1.5 text-left text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            isDisabled={isPending}
            action={() => runAction(toggleSubscriptionArchivizationAction)}
          >
            {isArchived ? "Unarchive" : "Archive"}
          </ActionButton>

          <ActionButton
            styles="flex w-full items-center rounded-lg px-3 py-1.5 text-left text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            isDisabled={isPending}
            action={() => runAction(deleteSubscriptionAction)}
          >
            {isPending ? "Deleting..." : "Delete"}
          </ActionButton>
        </div>
      )}

      {error && <span className="mt-1 text-[11px] text-rose-400">{error}</span>}
    </div>
  );
}
