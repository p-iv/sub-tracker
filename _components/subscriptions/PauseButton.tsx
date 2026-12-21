"use client";

import { useState, useTransition } from "react";
import { SubscriptionStatus } from "@/_types/subscriptions";
import { toggleSubscriptionPauseAction } from "@/_lib/actions";

interface PauseButtonProps {
  isPaused: boolean;
  status: SubscriptionStatus;
  id: string;
}

export default function PauseButton({
  isPaused,
  status,
  id,
}: PauseButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const isDisabled =
    isPending || status === "archived" || status === "cancelled";

  const handleClick = () => {
    setError(null);
    startTransition(async () => {
      const result = await toggleSubscriptionPauseAction(id);
      if (!result.ok) {
        setError(result.error ?? "The subscription status could not be changed.");
      }
    });
  };

  return (
    <button
      type="button"
      className={
        isDisabled
          ? "rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 cursor-not-allowed bg-slate-800"
          : "rounded-lg border border-slate-700/80 bg-slate-800/50 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700/70 cursor-pointer"
      }
      onClick={handleClick}
      disabled={isDisabled}
    >
      {isPaused ? "Resume" : "Pause"}
    </button>
  );
}
