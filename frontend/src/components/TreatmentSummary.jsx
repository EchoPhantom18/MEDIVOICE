import { Activity, Database, Gauge, ShieldCheck, Stethoscope } from "lucide-react";

function formatScore(score) {
  return typeof score === "number" ? `${Math.round(score * 100)}%` : "N/A";
}

function getRelatedDiseases(report) {
  const values = report.source_references?.map((source) => source.related_disease).filter(Boolean) || [];
  return [...new Set(values)].join(", ") || report.patient_journey?.[0]?.detail || "Not specified";
}

export default function TreatmentSummary({ report }) {
  if (!report) {
    return null;
  }

  const summaryItems = [
    {
      label: "Treatment",
      value: report.treatment,
      icon: Stethoscope,
    },
    {
      label: "Related disease",
      value: getRelatedDiseases(report),
      icon: Activity,
    },
    {
      label: "Discussions analyzed",
      value: report.discussion_count,
      icon: Database,
    },
    {
      label: "Average credibility",
      value: formatScore(report.average_credibility_score),
      icon: ShieldCheck,
    },
    {
      label: "Confidence label",
      value: report.confidence_label || "N/A",
      icon: Gauge,
    },
  ];

  return (
    <section className="panel">
      <div>
        <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">
          Treatment Summary
        </p>
        <h2 className="mt-1 text-2xl font-semibold capitalize text-slate-950 dark:text-white">
          {report.treatment}
        </h2>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {summaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.label} className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
              <Icon className="h-5 w-5 text-mint-600 dark:text-mint-300" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-slate-500 dark:text-slate-400">{item.label}</p>
              <p className="mt-1 font-semibold capitalize text-slate-950 dark:text-white">{item.value}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
