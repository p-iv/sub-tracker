import StatCard from "./StatCard";

export default function SubscriptionStats() {
  return (
    <section className="w-full grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Koszt / miesiąc"
        value="642,50 PLN"
        subtitle="Znormalizowane (roczne / 12)"
      >
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-400">
            +2.4%
          </span>
          <span className="text-slate-400">vs poprz.</span>
        </div>
      </StatCard>

      <StatCard
        title="Koszt / rok"
        value="7 710,00 PLN"
        subtitle="Suma roczna zobowiązań"
      >
        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-400">
          +4.1%
        </span>
      </StatCard>

      <StatCard
        title="Najbliższe 14 dni"
        value="219,00 PLN"
        subtitle="4 płatności nadchodzące"
      >
        <span className="text-xs font-medium text-amber-400">
          Najbliższa za 2 dni
        </span>
      </StatCard>

      <StatCard
        title="Aktywne subskrypcje"
        value="12 aktywnych"
        subtitle="2 wstrzymane • 1 anulowana"
      >
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-1/4 rounded-full bg-slate-400" />
        </div>
      </StatCard>
    </section>
  );
}
