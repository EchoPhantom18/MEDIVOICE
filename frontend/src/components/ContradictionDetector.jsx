import { GitCompareArrows } from "lucide-react";

export default function ContradictionDetector({ data }) {
  if (!data) return null;

  return (
    <section className={`panel ${data.mixed_experiences_detected ? "border-amber-200 bg-amber-50 dark:border-amber-700/60 dark:bg-amber-950/30" : ""}`}>
      <div className="flex items-center gap-2">
        <GitCompareArrows className="h-5 w-5 text-amber-600 dark:text-amber-300" aria-hidden="true" />
        <h2 className="section-title">AI Contradiction Detector</h2>
      </div>
      <p className="mt-3 font-semibold text-slate-800 dark:text-slate-100">{data.message}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-mint-50 p-4 dark:bg-mint-500/10">
          <p className="text-sm text-slate-500 dark:text-slate-400">Positive evidence</p>
          <p className="mt-2 text-3xl font-semibold text-mint-800 dark:text-mint-100">{data.positive_evidence_count}</p>
        </div>
        <div className="rounded-lg bg-amber-50 p-4 dark:bg-amber-500/10">
          <p className="text-sm text-slate-500 dark:text-slate-400">Negative evidence</p>
          <p className="mt-2 text-3xl font-semibold text-amber-800 dark:text-amber-100">{data.negative_evidence_count}</p>
        </div>
      </div>
    </section>
  );
}
