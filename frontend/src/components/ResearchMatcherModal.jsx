import { FlaskConical, X } from "lucide-react";

const statusStyles = {
  "Supported by clinical literature": "bg-mint-100 text-mint-800 dark:bg-mint-500/20 dark:text-mint-100",
  "Limited evidence": "bg-clinical-50 text-clinical-800 dark:bg-clinical-500/15 dark:text-clinical-100",
  "Contradicted or risky claim": "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-100",
  "Needs doctor verification": "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-100",
};

export default function ResearchMatcherModal({ alignment = [], onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <section className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-3">
            <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-200">
              <FlaskConical className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">Discussion-to-Research Matcher</p>
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Research Alignment Signals</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
          These are demo research alignment signals, not verified facts or medical recommendations.
        </p>

        <div className="mt-5 space-y-3">
          {alignment.map((item) => (
            <article key={`${item.claim}-${item.source?.url}`} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <p className="font-semibold text-slate-950 dark:text-white">{item.claim}</p>
                <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[item.status] || statusStyles["Needs doctor verification"]}`}>
                  {item.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.reason}</p>
              <p className="mt-3 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">{item.signal_label}</p>
            </article>
          ))}
          {alignment.length === 0 && (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              No research alignment signal was generated for this sample.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
