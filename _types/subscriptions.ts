export type BillingCycle = "monthly" | "yearly" | "weekly" | "quarterly";

export type SubscriptionStatus = "active" | "paused" | "cancelled" | "archived";

export type SubscriptionCategory =
  | "ai-tools"
  | "cloud"
  | "entertainment"
  | "design"
  | "other";

export interface Subscription {
  id: string;
  name: string;
  category: SubscriptionCategory;
  status: SubscriptionStatus;
  amountMinor: number;
  currency: string;

  billingCycle: BillingCycle;
  intervalCount: number;

  startDate: string;
  nextBillingDate: string;
  cancelAtPeriodEnd: boolean;

  notes?: string;
}

export interface SubscriptionRow extends Omit<
  Subscription,
  | "amountMinor"
  | "billingCycle"
  | "intervalCount"
  | "startDate"
  | "nextBillingDate"
  | "cancelAtPeriodEnd"
  | "notes"
> {
  amount_minor: number;
  billing_cycle: BillingCycle;
  interval_count: number;
  start_date: string;
  next_billing_date: string;
  cancel_at_period_end: 0 | 1;
  notes: string | null;
}
