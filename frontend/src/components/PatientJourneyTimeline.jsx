import { Activity, CircleDot } from "lucide-react";

export default function PatientJourneyTimeline({ journey = [] }) {
  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <Activity className="h-5 w-5 text-clinical-600 dark:text-clinical-300" aria-hidden="true" />
        <h2 className="section-title">Patient Journey Signals</h2>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-5">
        {journey.map((item, index) => (
          <article key={item.stage} className="relative rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-clinical-100 text-clinical-700 dark:bg-clinical-500/20 dark:text-clinical-100">
                {index + 1}
              </span>
              <CircleDot className="h-4 w-4 text-mint-600 dark:text-mint-300" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-sm font-semibold uppercase text-slate-500 dark:text-slate-400">{item.stage}</h3>
            <p className="mt-2 text-sm font-medium capitalize leading-6 text-slate-800 dark:text-slate-100">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
