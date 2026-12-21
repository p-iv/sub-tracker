import { SubscriptionRow } from "@/_types/subscriptions";

const sql = require("better-sqlite3");
const db = sql("subscriptions.db");

export async function getAllSubscriptions(): Promise<SubscriptionRow[]> {
  const stmt = db.prepare("SELECT * FROM subscriptions");
  return stmt.all();
}

export async function toggleSubscriptionPause(
  subscriptionId: string,
): Promise<{ ok: boolean; error?: string }> {
  const stmt = db.prepare(
    "UPDATE subscriptions SET status = CASE WHEN status = 'paused' THEN 'active' ELSE 'paused' END WHERE id = ?",
  );
  stmt.run(subscriptionId);
  return { ok: true };
}
