import SubStats from "@/_components/metrics/SubStats";
import { SubscriptionsList } from "@/_components/subscriptions/SubscriptionsList";

export default function Home() {
  return (
    <main className="min-h-screen w-full p-4 sm:p-6 lg:p-10">
      <div className="flex w-full min-w-0 flex-col gap-6">
        <SubStats />
        <SubscriptionsList />
      </div>
    </main>
  );
}
