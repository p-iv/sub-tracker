"use client";

import { useEffect, useRef, useState } from "react";

type StatFormatMode = "currency" | "activeCount" | "integer";
type FlashDirection = "up" | "down" | null;

interface AnimatedStatValueProps {
  value: number;
  mode?: StatFormatMode;
  currency?: string;
  durationMs?: number;
  className?: string;
}

function formatStatValue(
  val: number,
  mode: StatFormatMode,
  currency: string,
): string {
  if (mode === "currency") {
    return `${(val / 100).toFixed(2)} ${currency}`;
  }
  if (mode === "activeCount") {
    return `${Math.round(val)} active`;
  }
  return Math.round(val).toString();
}

export default function AnimatedStatValue({
  value,
  mode = "integer",
  currency = "PLN",
  durationMs = 400,
  className = "",
}: AnimatedStatValueProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [flashDirection, setFlashDirection] = useState<FlashDirection>(null);

  const prevValueRef = useRef(value);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const startValue = prevValueRef.current;
    if (startValue === value) return;

    prevValueRef.current = value;
    setFlashDirection(value > startValue ? "up" : "down");

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (value - startValue) * eased;

      setDisplayValue(current);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    frameRef.current = requestAnimationFrame(tick);

    const flashTimeout = window.setTimeout(() => {
      setFlashDirection(null);
    }, durationMs + 150);

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      window.clearTimeout(flashTimeout);
    };
  }, [value, durationMs]);

  const flashClass =
    flashDirection === "up"
      ? "motion-reduce:transition-none scale-[1.03] text-teal-300"
      : flashDirection === "down"
        ? "motion-reduce:transition-none scale-[1.03] text-rose-400"
        : "motion-reduce:transition-none scale-100";

  return (
    <span
      className={`inline-block tabular-nums transition-all duration-300 ${flashClass} ${className}`}
    >
      {formatStatValue(displayValue, mode, currency)}
    </span>
  );
}
