import { Subscription } from "@/_types/subscriptions";

const sql = require("better-sqlite3");
const db = sql("subscriptions.db");

const dummySubscriptions: Subscription[] = [
  {
    id: "sub_001",
    name: "ChatGPT Plus",
    category: "ai-tools",
    status: "active",
    amountMinor: 2000,
    currency: "USD",
    billingCycle: "monthly",
    intervalCount: 1,
    startDate: "2026-01-22",
    nextBillingDate: "2026-12-22",
    cancelAtPeriodEnd: false,
    notes: "Plan prywatny do codziennej pracy i nauki.",
  },
  {
    id: "sub_002",
    name: "Hetzner Cloud",
    category: "cloud",
    status: "active",
    amountMinor: 1200,
    currency: "EUR",
    billingCycle: "monthly",
    intervalCount: 1,
    startDate: "2026-03-25",
    nextBillingDate: "2026-12-25",
    cancelAtPeriodEnd: false,
    notes: "Serwer VPS pod projekty testowe.",
  },
  {
    id: "sub_003",
    name: "Spotify Duo",
    category: "entertainment",
    status: "paused",
    amountMinor: 3000,
    currency: "PLN",
    billingCycle: "monthly",
    intervalCount: 1,
    startDate: "2025-11-10",
    nextBillingDate: "2027-01-10",
    cancelAtPeriodEnd: false,
    notes: "Wstrzymane na czas testowania innej usługi.",
  },
  {
    id: "sub_004",
    name: "GitHub Copilot",
    category: "ai-tools",
    status: "active",
    amountMinor: 10000,
    currency: "USD",
    billingCycle: "yearly",
    intervalCount: 1,
    startDate: "2025-12-29",
    nextBillingDate: "2026-12-29",
    cancelAtPeriodEnd: false,
    notes: "Rozliczenie roczne.",
  },
  {
    id: "sub_005",
    name: "Netflix Premium",
    category: "entertainment",
    status: "active",
    amountMinor: 6000,
    currency: "PLN",
    billingCycle: "monthly",
    intervalCount: 1,
    startDate: "2024-06-01",
    nextBillingDate: "2027-01-01",
    cancelAtPeriodEnd: false,
  },
  {
    id: "sub_006",
    name: "Adobe Creative Cloud",
    category: "design",
    status: "active",
    amountMinor: 25490,
    currency: "PLN",
    billingCycle: "monthly",
    intervalCount: 1,
    startDate: "2026-02-03",
    nextBillingDate: "2027-01-03",
    cancelAtPeriodEnd: false,
    notes: "Pakiet wszystkich aplikacji.",
  },
  {
    id: "sub_007",
    name: "Figma Professional",
    category: "design",
    status: "active",
    amountMinor: 1500,
    currency: "EUR",
    billingCycle: "monthly",
    intervalCount: 1,
    startDate: "2026-05-14",
    nextBillingDate: "2027-01-14",
    cancelAtPeriodEnd: false,
  },
  {
    id: "sub_008",
    name: "Vercel Pro",
    category: "cloud",
    status: "active",
    amountMinor: 2000,
    currency: "USD",
    billingCycle: "monthly",
    intervalCount: 1,
    startDate: "2026-09-02",
    nextBillingDate: "2027-01-02",
    cancelAtPeriodEnd: false,
    notes: "Hosting dla aplikacji Next.js.",
  },
  {
    id: "sub_009",
    name: "JetBrains All Products Pack",
    category: "ai-tools",
    status: "cancelled",
    amountMinor: 28900,
    currency: "EUR",
    billingCycle: "yearly",
    intervalCount: 1,
    startDate: "2025-12-30",
    nextBillingDate: "2026-12-30",
    cancelAtPeriodEnd: true,
    notes: "Anulowane, aktywne do końca bieżącego okresu.",
  },
  {
    id: "sub_010",
    name: "iCloud+ 200GB",
    category: "other",
    status: "archived",
    amountMinor: 1499,
    currency: "PLN",
    billingCycle: "monthly",
    intervalCount: 1,
    startDate: "2024-01-15",
    nextBillingDate: "2026-08-15",
    cancelAtPeriodEnd: false,
    notes: "Stary plan przeniesiony do archiwum.",
  },
];

db.prepare(
  `
   CREATE TABLE IF NOT EXISTS subscriptions (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('ai-tools', 'cloud', 'entertainment', 'design', 'other')),
    status TEXT NOT NULL CHECK (status IN ('active', 'paused', 'cancelled', 'archived')),
    amount_minor INTEGER NOT NULL CHECK (amount_minor >= 0),
    currency TEXT NOT NULL CHECK (length(currency) = 3),
    billing_cycle TEXT NOT NULL CHECK (billing_cycle IN ('monthly', 'yearly', 'weekly', 'quarterly')),
    interval_count INTEGER NOT NULL DEFAULT 1 CHECK (interval_count > 0),
    start_date TEXT NOT NULL,
    next_billing_date TEXT NOT NULL,
    cancel_at_period_end INTEGER NOT NULL DEFAULT 0 CHECK (cancel_at_period_end IN (0, 1)),
    notes TEXT
);
`,
).run();

async function initData() {
  const stmt = db.prepare(`
        INSERT INTO subscriptions VALUES (
         @id,
         @name,
         @category,
         @status,
         @amountMinor,
         @currency,
         @billingCycle,
         @intervalCount,
         @startDate,
         @nextBillingDate,
         @cancelAtPeriodEnd,
         @notes
      )
        `);

  for (const sub of dummySubscriptions) {
    stmt.run({
      ...sub,
      cancelAtPeriodEnd: sub.cancelAtPeriodEnd ? 1 : 0,
      notes: sub.notes ?? null,
    });
  }
}

try {
  initData().then(() => {
    console.log("Database initialized with dummy data.");
  });
} catch (error) {
  console.error("Error initializing database:", error);
}
