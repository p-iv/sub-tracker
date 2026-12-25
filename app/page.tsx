import SubStats from "@/_components/metrics/SubStats";
import { SubscriptionsList } from "@/_components/subscriptions/SubscriptionsList";
import { getAllSubscriptions } from "@/_lib/subscriptions";
import { SubscriptionRow } from "@/_types/subscriptions";

export default async function Home() {
  const subscriptions: SubscriptionRow[] = await getAllSubscriptions();
  return (
    <main className="min-h-screen w-full p-4 sm:p-6 lg:p-10">
      <div className="flex w-full min-w-0 flex-col gap-6">
        <SubStats subscriptions={subscriptions} />
        <SubscriptionsList subscriptions={subscriptions} />
      </div>
    </main>
  );
}
