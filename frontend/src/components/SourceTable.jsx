import { BadgeCheck, ExternalLink } from "lucide-react";
import { useMemo } from "react";

function formatScore(score) {
  return typeof score === "number" ? `${Math.round(score * 100)}%` : "N/A";
}

export default function SourceTable({ sources = [], doctorOnly = false }) {
  const visibleSources = useMemo(
    () => (doctorOnly ? sources.filter((source) => source.doctor_verified) : sources),
    [doctorOnly, sources],
  );

  return (
    <section className="panel">
      <div>
        <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">Source Traceability</p>
        <h2 className="mt-1 section-title">Traceable Sources</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Source table includes title, platform, URL, credibility score, confidence label, and doctor verification.
        </p>
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <th className="py-3 pr-4 font-semibold">Source</th>
              <th className="py-3 pr-4 font-semibold">Platform</th>
              <th className="py-3 pr-4 font-semibold">Credibility</th>
              <th className="py-3 pr-4 font-semibold">Confidence</th>
              <th className="py-3 pr-4 font-semibold">Verification</th>
              <th className="py-3 pr-4 font-semibold">URL</th>
            </tr>
          </thead>
          <tbody>
            {visibleSources.map((source) => (
              <tr key={source.url} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                <td className="py-3 pr-4 font-medium text-slate-800 dark:text-slate-100">{source.title}</td>
                <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{source.platform}</td>
                <td className="py-3 pr-4">
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-100">
                    {formatScore(source.credibility_score)}
                  </span>
                </td>
                <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{source.confidence_label}</td>
                <td className="py-3 pr-4">
                  {source.doctor_verified ? (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-mint-100 px-2.5 py-1 font-semibold text-mint-800 dark:bg-mint-500/20 dark:text-mint-100">
                      <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                      Doctor-reviewed source
                    </span>
                  ) : (
                    <span className="text-slate-500 dark:text-slate-400">Not reviewed</span>
                  )}
                </td>
                <td className="py-3 pr-4">
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-clinical-700 hover:text-clinical-900 dark:text-clinical-200"
                  >
                    Open
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visibleSources.length === 0 && (
          <p className="py-5 text-sm text-slate-500 dark:text-slate-400">No doctor-reviewed sources in this report.</p>
        )}
      </div>
    </section>
  );
}
