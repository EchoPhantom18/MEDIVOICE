import { Gauge } from "lucide-react";

export default function ConfidenceMeter({ meter }) {
  if (!meter) return null;

  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <Gauge className="h-5 w-5 text-clinical-600 dark:text-clinical-300" aria-hidden="true" />
        <h2 className="section-title">AI Confidence Meter</h2>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[260px_1fr]">
        <div className="rounded-lg bg-clinical-50 p-5 dark:bg-clinical-500/10">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Overall confidence</p>
          <p className="mt-2 text-4xl font-semibold text-clinical-800 dark:text-clinical-100">{meter.percent}%</p>
          <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">{meter.label}</p>
          <div className="mt-4 h-2 rounded-full bg-white dark:bg-slate-900">
            <div className="h-2 rounded-full bg-clinical-600" style={{ width: `${meter.percent}%` }} />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {Object.entries(meter.inputs || {}).map(([key, value]) => (
            <div key={key} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-sm font-semibold capitalize text-slate-500 dark:text-slate-400">{key.replaceAll("_", " ")}</p>
              <p className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
