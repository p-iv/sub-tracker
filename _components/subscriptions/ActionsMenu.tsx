"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import {
  toggleSubscriptionArchivizationAction,
  toggleSubscriptionCancellationAction,
  deleteSubscriptionAction,
} from "@/_lib/actions";
import type { SubscriptionStatus } from "@/_types/subscriptions";
import { useAnchoredMenuPosition } from "@/_hooks/useAnchoredMenuPosition";
import RowActionsMenuItems from "./ActionsMenuItems";

interface RowActionsMenuProps {
  id: string;
  status: SubscriptionStatus;
}

const MENU_WIDTH = 144;

export default function RowActionsMenu({ id, status }: RowActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const { coords, resetCoords } = useAnchoredMenuPosition(
    open,
    buttonRef,
    menuRef,
  );

  useEffect(() => {
    if (!open) return;

    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !containerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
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
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="More actions"
        disabled={isPending}
        onClick={() => {
          resetCoords();
          setOpen((prev) => !prev);
        }}
        className="rounded-lg px-2 py-1.5 text-sm text-slate-400 transition-colors hover:bg-slate-800 hover:text-white disabled:opacity-50"
      >
        •••
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{
              position: "fixed",
              width: MENU_WIDTH,
              right: coords?.right ?? 8,
              top: coords?.top,
              bottom: coords?.bottom,
              visibility: coords ? "visible" : "hidden",
            }}
            className="z-50 rounded-xl border border-slate-700/80 bg-slate-900 p-1 shadow-xl"
          >
            <RowActionsMenuItems
              status={status}
              isPending={isPending}
              onCancelToggle={() =>
                runAction(toggleSubscriptionCancellationAction)
              }
              onArchiveToggle={() =>
                runAction(toggleSubscriptionArchivizationAction)
              }
              onDelete={() => runAction(deleteSubscriptionAction, true)}
            />
          </div>,
          document.body,
        )}

      {error && <span className="mt-1 text-[11px] text-rose-400">{error}</span>}
    </div>
  );
}
