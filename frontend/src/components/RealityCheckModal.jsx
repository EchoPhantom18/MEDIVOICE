import { Scale, X } from "lucide-react";

const rows = [
  ["Expected recovery", "expected_recovery"],
  ["Community reported recovery", "community_reported_recovery"],
  ["Expected cost", "expected_cost"],
  ["Community reported cost", "community_reported_cost"],
  ["Expected side effects", "expected_side_effects"],
  ["Community reported side effects", "community_reported_side_effects"],
];

function formatValue(value) {
  if (Array.isArray(value)) {
    return value.join(", ");
  }
  return value || "Not enough data";
}

export default function RealityCheckModal({ realityCheck = {}, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <section className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-3">
            <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-clinical-50 text-clinical-700 dark:bg-clinical-500/15 dark:text-clinical-200">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">Treatment Reality Check</p>
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Expected vs Crowdsourced Reality</h2>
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

        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100">
          {realityCheck.label || "Based on crowdsourced discussion signals only."}
        </p>

        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
          {rows.map(([label, key]) => (
            <div key={key} className="grid gap-2 border-b border-slate-200 p-4 last:border-0 dark:border-slate-800 md:grid-cols-[220px_1fr]">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
              <p className="text-sm leading-6 text-slate-800 dark:text-slate-100">{formatValue(realityCheck[key])}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
