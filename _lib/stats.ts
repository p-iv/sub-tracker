import { DashboardStats } from "@/_types/stats";
import { SubscriptionRow } from "@/_types/subscriptions";
import { CurrencyCode, toCurrencyMinor } from "@/_utils/currency";
import { getDiffDaysFromUtcToday } from "@/_utils/dateFormat";

export function computeSubscriptionStats(
  items: SubscriptionRow[],
  now: Date = new Date(),
  targetCurrency: CurrencyCode = "PLN",
): DashboardStats {
  const startOfToday = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
  );

  let monthlyCostMinor = 0;
  let upcoming14DaysMinor = 0;
  let upcoming14DaysCount = 0;
  let activeCount = 0;
  let pausedCount = 0;
  let cancelledCount = 0;
  let archivedCount = 0;

  for (const sub of items) {
    if (sub.status === "active") activeCount++;
    else if (sub.status === "paused") pausedCount++;
    else if (sub.status === "cancelled") cancelledCount++;
    else if (sub.status === "archived") archivedCount++;

    if (sub.status !== "active") continue;

    const amountInTargetMinor = toCurrencyMinor(
      sub.amount_minor,
      sub.currency,
      targetCurrency,
    );
    const interval = Math.max(1, sub.interval_count || 1);

    if (sub.billing_cycle === "monthly") {
      monthlyCostMinor += amountInTargetMinor / interval;
    } else if (sub.billing_cycle === "yearly") {
      monthlyCostMinor += amountInTargetMinor / (12 * interval);
    } else if (sub.billing_cycle === "quarterly") {
      monthlyCostMinor += amountInTargetMinor / (3 * interval);
    } else if (sub.billing_cycle === "weekly") {
      monthlyCostMinor += (amountInTargetMinor * 52) / (12 * interval);
    }

    const diffDays = getDiffDaysFromUtcToday(
      sub.next_billing_date,
      startOfToday,
    );
    if (diffDays !== null && diffDays >= 0 && diffDays <= 14) {
      upcoming14DaysMinor += amountInTargetMinor;
      upcoming14DaysCount++;
    }
  }

  const monthlyRounded = Math.round(monthlyCostMinor);

  return {
    monthlyCostMinor: monthlyRounded,
    yearlyCostMinor: monthlyRounded * 12,
    upcoming14DaysMinor: Math.round(upcoming14DaysMinor),
    upcoming14DaysCount,
    activeCount,
    pausedCount,
    cancelledCount,
    archivedCount,
  };
}
