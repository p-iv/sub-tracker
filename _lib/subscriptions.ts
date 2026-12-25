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

export async function toggleSubscriptionCancellation(
  subscriptionId: string,
): Promise<{ ok: boolean; error?: string }> {
  const stmt = db.prepare(
    "UPDATE subscriptions SET status = CASE WHEN status = 'cancelled' THEN 'active' ELSE 'cancelled' END WHERE id = ?",
  );
  stmt.run(subscriptionId);
  return { ok: true };
}

export async function toggleSubscriptionArchivization(
  subscriptionId: string,
): Promise<{ ok: boolean; error?: string }> {
  const stmt = db.prepare(
    "UPDATE subscriptions SET status = CASE WHEN status = 'archived' THEN 'active' ELSE 'archived' END WHERE id = ?",
  );
  stmt.run(subscriptionId);
  return { ok: true };
}

export async function deleteSubscription(
  subscriptionId: string,
): Promise<{ ok: boolean; error?: string }> {
  const stmt = db.prepare("DELETE FROM subscriptions WHERE id = ?");
  stmt.run(subscriptionId);
  return { ok: true };
}
