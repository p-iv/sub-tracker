import { SubscriptionRow } from "@/_types/subscriptions";
import StatCard from "./StatCard";
import { computeSubscriptionStats } from "@/_lib/stats";

interface SubscriptionStatsProps {
  subscriptions: SubscriptionRow[];
}

export default function SubscriptionStats({
  subscriptions,
}: SubscriptionStatsProps) {
  const stats = computeSubscriptionStats(subscriptions);
  const totalTracked =
    stats.activeCount + stats.pausedCount + stats.cancelledCount;
  const activePercent =
    totalTracked > 0 ? Math.round((stats.activeCount / totalTracked) * 100) : 0;

  return (
    <section className="w-full grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Cost / month"
        value={`${(stats.monthlyCostMinor / 100).toFixed(2)} PLN`}
        subtitle="Normalized (year / 12)"
      >
        <div className="flex items-center gap-2 text-xs"></div>
      </StatCard>

      <StatCard
        title="Cost / year"
        value={`${(stats.yearlyCostMinor / 100).toFixed(2)} PLN`}
        subtitle="Annual commitment total"
      ></StatCard>

      <StatCard
        title="Closest 14 days"
        value={`${(stats.upcoming14DaysMinor / 100).toFixed(2)} PLN`}
        subtitle={`${stats.upcoming14DaysCount} payments coming up`}
      ></StatCard>

      <StatCard
        title="Active subscriptions"
        value={`${stats.activeCount} active`}
        subtitle={`${stats.pausedCount} paused • ${stats.cancelledCount} cancelled`}
      >
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            style={{ width: `${activePercent}%` }}
            className="h-full rounded-full bg-slate-400 transition-all duration-300"
          />
        </div>
      </StatCard>
    </section>
  );
}
