import { AlertTriangle, BadgeCheck, FileText, ShieldCheck, Users } from "lucide-react";

function formatScore(score) {
  return typeof score === "number" ? `${Math.round(score * 100)}%` : "N/A";
}

export default function SummaryCards({ report }) {
  if (!report) {
    return null;
  }

  const cards = [
    {
      label: "Average credibility",
      value: formatScore(report.average_credibility_score),
      icon: ShieldCheck,
      accent: "text-mint-600 dark:text-mint-300",
    },
    {
      label: "Source confidence",
      value: report.confidence_label || "N/A",
      icon: ShieldCheck,
      accent: "text-clinical-600 dark:text-clinical-300",
    },
    {
      label: "Discussions analyzed",
      value: report.discussion_count,
      icon: Users,
      accent: "text-clinical-600 dark:text-clinical-300",
    },
    {
      label: "Doctor-reviewed",
      value: report.doctor_verified_source_count || 0,
      icon: BadgeCheck,
      accent: "text-mint-600 dark:text-mint-300",
    },
    {
      label: "Source references",
      value: report.source_references?.length || 0,
      icon: FileText,
      accent: "text-slate-600 dark:text-slate-300",
    },
    {
      label: "Flagged claims",
      value: report.misinformation_flags?.length || 0,
      icon: AlertTriangle,
      accent: "text-amber-600 dark:text-amber-300",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="panel">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{card.label}</p>
              <Icon className={`h-5 w-5 ${card.accent}`} aria-hidden="true" />
            </div>
            <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{card.value}</p>
          </div>
        );
      })}
    </div>
  );
}
