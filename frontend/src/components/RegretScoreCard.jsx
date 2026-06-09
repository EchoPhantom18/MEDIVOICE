import { MessageSquareWarning } from "lucide-react";

export default function RegretScoreCard({ regret }) {
  if (!regret) return null;

  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <MessageSquareWarning className="h-5 w-5 text-amber-600 dark:text-amber-300" aria-hidden="true" />
        <h2 className="section-title">Treatment Regret Score</h2>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-[220px_1fr]">
        <div className="rounded-lg bg-amber-50 p-4 dark:bg-amber-500/10">
          <p className="text-sm font-semibold text-amber-800 dark:text-amber-100">Regret phrase mentions</p>
          <p className="mt-2 text-4xl font-semibold text-amber-900 dark:text-amber-100">{regret.regret_percent}%</p>
          <p className="mt-1 text-sm text-amber-800 dark:text-amber-100">{regret.regret_count} discussion(s)</p>
        </div>
        <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
          <p className="text-sm font-semibold uppercase text-slate-500 dark:text-slate-400">Tracked phrases</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {regret.phrases_tracked?.map((phrase) => (
              <span key={phrase} className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-100">
                {phrase}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
