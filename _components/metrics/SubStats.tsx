import { SubscriptionRow } from "@/_types/subscriptions";
import StatCard from "./StatCard";
import AnimatedStatValue from "./AnimatedStatValue";
import { computeSubscriptionStats } from "@/_lib/stats";

interface SubscriptionStatsProps {
  subscriptions: SubscriptionRow[];
}

const formatPln = (minor: number) => `${(minor / 100).toFixed(2)} PLN`;

export default function SubscriptionStats({
  subscriptions,
}: SubscriptionStatsProps) {
  const stats = computeSubscriptionStats(subscriptions);
  const totalTracked =
    stats.activeCount + stats.pausedCount + stats.cancelledCount;
  const activePercent =
    totalTracked > 0 ? Math.round((stats.activeCount / totalTracked) * 100) : 0;

  return (
    <section className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Cost / month"
        value={
          <AnimatedStatValue
            value={stats.monthlyCostMinor}
            mode="currency"
            currency="PLN"
          />
        }
        subtitle="Normalized (year / 12)"
      />

      <StatCard
        title="Cost / year"
        value={
          <AnimatedStatValue
            value={stats.yearlyCostMinor}
            mode="currency"
            currency="PLN"
          />
        }
        subtitle="Annual commitment total"
      />

      <StatCard
        title="Closest 14 days"
        value={
          <AnimatedStatValue
            value={stats.upcoming14DaysMinor}
            mode="currency"
            currency="PLN"
          />
        }
        subtitle={`${stats.upcoming14DaysCount} payments coming up`}
      />

      <StatCard
        title="Active subscriptions"
        value={
          <AnimatedStatValue value={stats.activeCount} mode="activeCount" />
        }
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
