import { Target } from "lucide-react";

export default function SuccessSignalsCard({ signals }) {
  if (!signals) return null;

  const items = [
    { label: "Positive outcome", value: signals.positive_outcome_percent, color: "bg-mint-500" },
    { label: "Moderate outcome", value: signals.moderate_outcome_percent, color: "bg-clinical-500" },
    { label: "Negative outcome", value: signals.negative_outcome_percent, color: "bg-amber-500" },
  ];

  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <Target className="h-5 w-5 text-mint-600 dark:text-mint-300" aria-hidden="true" />
        <h2 className="section-title">Treatment Success Signals</h2>
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">{signals.label}</p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.label} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">{item.value}%</p>
            <div className="mt-3 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
              <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
