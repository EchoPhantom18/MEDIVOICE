import { MapPinned } from "lucide-react";

export default function GeographicInsights({ regions = [] }) {
  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <MapPinned className="h-5 w-5 text-clinical-600 dark:text-clinical-300" aria-hidden="true" />
        <h2 className="section-title">Geographic Treatment Insights</h2>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {regions.map((region) => (
          <article key={region.region} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="font-semibold text-slate-950 dark:text-white">{region.region}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{region.discussion_count} discussion(s)</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {region.common_concerns.map((concern) => (
                <span key={concern} className="rounded-lg bg-clinical-50 px-2.5 py-1 text-sm font-medium text-clinical-800 dark:bg-clinical-500/20 dark:text-clinical-100">
                  {concern}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
