const MS_PER_DAY = 1000 * 60 * 60 * 24;

function parseDateToUtcDay(input: string | Date): number {
  if (input instanceof Date) {
    return Date.UTC(
      input.getUTCFullYear(),
      input.getUTCMonth(),
      input.getUTCDate(),
    );
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input.trim());
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    return Date.UTC(year, month, day);
  }

  const parsed = new Date(input);
  return Date.UTC(
    parsed.getUTCFullYear(),
    parsed.getUTCMonth(),
    parsed.getUTCDate(),
  );
}

type nextBillingDate = string | Date | null | undefined;

export function getDaysUntilPayment(
  nextBillingDate: nextBillingDate,
  now: Date = new Date(),
): number | null {
  if (!nextBillingDate) return null;

  const targetDay = parseDateToUtcDay(nextBillingDate);
  const currentDay = parseDateToUtcDay(now);

  if (Number.isNaN(targetDay) || Number.isNaN(currentDay)) return null;

  return Math.round((targetDay - currentDay) / MS_PER_DAY);
}

export function formatDaysUntilPayment(
  nextBillingDate: nextBillingDate,
  now: Date = new Date(),
): string {
  const days = getDaysUntilPayment(nextBillingDate, now);

  if (days === null) return "—";
  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  if (days > 1) return `in ${days} days`;

  const overdue = Math.abs(days);
  return overdue === 1 ? "1 day past due" : `${overdue} days past due`;
}

export function formatDate(date: string | Date): string {
  const d = date instanceof Date ? date : new Date(date);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function getDiffDaysFromUtcToday(
  dateString: string | null | undefined,
  startOfTodayUtcMs: number,
): number | null {
  if (!dateString) return null;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);

  const targetUtcMs = Date.UTC(year, month, day);
  if (!Number.isFinite(targetUtcMs)) return null;

  const msPerDay = 86_400_000;
  return Math.round((targetUtcMs - startOfTodayUtcMs) / msPerDay);
}
