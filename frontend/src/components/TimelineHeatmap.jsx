import { CalendarDays } from "lucide-react";

const intensityClass = {
  0: "bg-slate-50 dark:bg-slate-800/70",
  1: "bg-clinical-50 dark:bg-clinical-500/10",
  2: "bg-clinical-100 dark:bg-clinical-500/20",
  3: "bg-mint-100 dark:bg-mint-500/20",
};

export default function TimelineHeatmap({ stages = [] }) {
  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <CalendarDays className="h-5 w-5 text-clinical-600 dark:text-clinical-300" aria-hidden="true" />
        <h2 className="section-title">Experience Timeline Heatmap</h2>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-5">
        {stages.map((stage) => (
          <article key={stage.stage} className={`rounded-lg border border-slate-200 p-4 dark:border-slate-800 ${intensityClass[stage.intensity] || intensityClass[0]}`}>
            <p className="font-semibold text-slate-950 dark:text-white">{stage.stage}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{stage.mention_count} mention(s)</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {stage.reported?.length ? (
                stage.reported.map((item) => (
                  <span key={item} className="rounded-lg bg-white px-2 py-1 text-xs font-semibold capitalize text-slate-700 dark:bg-slate-900 dark:text-slate-100">
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-sm text-slate-500 dark:text-slate-400">No signal</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
