import { Route } from "lucide-react";

export default function JourneyStoryTimeline({ story }) {
  if (!story) return null;

  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <Route className="h-5 w-5 text-mint-600 dark:text-mint-300" aria-hidden="true" />
        <h2 className="section-title">Treatment Journey Stories</h2>
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">{story.label}</p>
      <div className="mt-5 grid gap-3 md:grid-cols-5">
        {story.stages?.map((stage, index) => (
          <article key={stage.stage} className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-mint-600 text-sm font-semibold text-white">
              {index + 1}
            </span>
            <h3 className="mt-4 text-sm font-semibold uppercase text-slate-500 dark:text-slate-400">{stage.stage}</h3>
            <p className="mt-2 text-sm font-medium capitalize leading-6 text-slate-800 dark:text-slate-100">{stage.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
