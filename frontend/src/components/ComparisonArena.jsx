import { BarChart3, ShieldAlert } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

function formatScore(score) {
  return typeof score === "number" ? `${Math.round(score * 100)}%` : "N/A";
}

function sideEffectCount(report) {
  return report.common_side_effects?.reduce((sum, item) => sum + item.count, 0) || 0;
}

function recoveryWeeks(report) {
  return report.recovery_timeline_analytics?.most_mentioned_weeks || 0;
}

export default function ComparisonArena({ comparison }) {
  if (!comparison) return null;

  const chartData = comparison.reports.map((report) => {
    const advanced = report.advanced_features || {};
    return {
      name: report.treatment,
      sentiment: report.sentiment_score,
      sideEffects: sideEffectCount(report),
      costMentions: advanced.cost_analytics?.samples?.length || 0,
      recoveryWeeks: recoveryWeeks(report),
      regret: advanced.regret_score?.regret_percent || 0,
      credibility: Math.round(report.average_credibility_score * 100),
      misinformation: report.misinformation_count,
      doctorVerified: report.doctor_verified_source_count,
    };
  });

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-950 shadow-soft dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100">
        <div className="flex gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
          <p className="font-semibold">Comparison based on public discussion signals only.</p>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        {comparison.reports.map((report) => {
          const advanced = report.advanced_features || {};
          return (
            <article key={report.treatment} className="panel">
              <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">Comparison Arena</p>
              <h2 className="mt-1 text-2xl font-semibold capitalize text-slate-950 dark:text-white">{report.treatment}</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Metric label="Sentiment score" value={report.sentiment_score} />
                <Metric label="Side effect mentions" value={sideEffectCount(report)} />
                <Metric label="Cost samples" value={advanced.cost_analytics?.samples?.length || 0} />
                <Metric label="Recovery time" value={report.most_mentioned_recovery_period || "Varied"} />
                <Metric label="Regret score" value={`${advanced.regret_score?.regret_percent || 0}%`} />
                <Metric label="Credibility" value={formatScore(report.average_credibility_score)} />
                <Metric label="Misinformation count" value={report.misinformation_count} />
                <Metric label="Doctor verified count" value={report.doctor_verified_source_count} />
              </div>
            </article>
          );
        })}
      </div>

      <section className="panel">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-clinical-600 dark:text-clinical-300" aria-hidden="true" />
          <h2 className="section-title">Arena Metrics Chart</h2>
        </div>
        <div className="mt-5 h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="credibility" fill="#21a886" name="Credibility %" radius={[6, 6, 0, 0]} />
              <Bar dataKey="sentiment" fill="#2488d8" name="Sentiment score" radius={[6, 6, 0, 0]} />
              <Bar dataKey="sideEffects" fill="#15588f" name="Side effects" radius={[6, 6, 0, 0]} />
              <Bar dataKey="recoveryWeeks" fill="#7c3aed" name="Recovery weeks" radius={[6, 6, 0, 0]} />
              <Bar dataKey="regret" fill="#f59e0b" name="Regret %" radius={[6, 6, 0, 0]} />
              <Bar dataKey="misinformation" fill="#dc2626" name="Misinformation" radius={[6, 6, 0, 0]} />
              <Bar dataKey="doctorVerified" fill="#0f766e" name="Doctor verified" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-xl font-semibold text-slate-950 dark:text-white">{value}</p>
    </div>
  );
}
