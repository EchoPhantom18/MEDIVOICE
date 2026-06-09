import { WalletCards } from "lucide-react";

export default function CostAnalyzer({ cost }) {
  if (!cost) return null;

  const items = [
    ["Average reported cost", cost.average_reported_cost],
    ["Lowest cost", cost.lowest_cost],
    ["Highest cost", cost.highest_cost],
    ["Insurance mentions", `${cost.insurance_mentions_percent}%`],
  ];

  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <WalletCards className="h-5 w-5 text-mint-600 dark:text-mint-300" aria-hidden="true" />
        <h2 className="section-title">Cost Reality Analyzer</h2>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map(([label, value]) => (
          <article key={label} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">{value}</p>
          </article>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Costs are self-reported sample discussion values and may mix currencies.</p>
    </section>
  );
}
