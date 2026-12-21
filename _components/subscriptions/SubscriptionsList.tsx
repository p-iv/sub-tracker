import { getAllSubscriptions } from "@/_lib/subscriptions";
import SubscriptionItem from "./SubscriptionItem";
import { SubscriptionRow } from "@/_types/subscriptions";

export async function SubscriptionsList() {
  const subscriptions: SubscriptionRow[] = await getAllSubscriptions();
  console.log("subscriptions: ", subscriptions);

  return (
    <section className="w-full h-full min-w-0 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900">
      <div className="px-5 pt-5 pb-4">
        <h2 className="text-base font-semibold text-slate-50">
          Subscriptions ({subscriptions.length})
        </h2>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center">
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-400">
              <span>Sort:</span>
              <select
                defaultValue="next"
                className="bg-transparent font-medium text-slate-200 focus:outline-none"
              >
                <option value="next" className="bg-slate-900">
                  Closest next payment
                </option>
                <option value="amount" className="bg-slate-900">
                  Amount
                </option>
                <option value="name" className="bg-slate-900">
                  Name
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-190 border-collapse text-left">
          <thead>
            <tr className="border-y border-slate-800/80 bg-slate-800 text-xs font-medium text-slate-400">
              <th className="px-5 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Cycle</th>
              <th className="px-4 py-3">Next Payment</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subscriptions.map((item) => (
              <SubscriptionItem key={item.id} item={item} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
