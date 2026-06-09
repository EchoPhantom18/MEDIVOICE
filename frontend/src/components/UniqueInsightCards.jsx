import { AlertTriangle, ArrowRight, FlaskConical, Lightbulb, RadarIcon, Scale } from "lucide-react";
import { useState } from "react";

import RealityCheckModal from "./RealityCheckModal";
import ResearchMatcherModal from "./ResearchMatcherModal";
import RiskRadarModal from "./RiskRadarModal";
import WishTheyKnewModal from "./WishTheyKnewModal";

function topRiskLabel(riskRadar = {}) {
  const [category, score] = Object.entries(riskRadar).sort((a, b) => b[1] - a[1])[0] || [];
  return category ? `${category}: ${score}/100 signal` : "Search signals were not enough to score risk.";
}

function realitySummary(realityCheck = {}) {
  if (realityCheck.community_reported_recovery) {
    return `Community recovery signal: ${realityCheck.community_reported_recovery}.`;
  }
  return "Expected vs community signals are summarized from sample discussions.";
}

function researchSummary(alignment = []) {
  const riskyCount = alignment.filter((item) => item.status === "Contradicted or risky claim").length;
  if (riskyCount) {
    return `${riskyCount} claim(s) need extra caution.`;
  }
  return `${alignment.length} research alignment signal(s) generated.`;
}

export default function UniqueInsightCards({ insights = {} }) {
  const [activeModal, setActiveModal] = useState(null);
  const lessons = insights.wish_they_knew || [];
  const riskRadar = insights.risk_radar || {};
  const realityCheck = insights.reality_check || {};
  const researchAlignment = insights.research_alignment || [];

  const cards = [
    {
      id: "wish",
      title: "What Patients Wish They Knew Earlier",
      summary: lessons[0] || "No strong lesson phrase was found yet.",
      icon: Lightbulb,
      tone: "text-mint-700 bg-mint-50 dark:text-mint-200 dark:bg-mint-500/15",
    },
    {
      id: "risk",
      title: "AI Risk Radar",
      summary: topRiskLabel(riskRadar),
      icon: RadarIcon,
      tone: "text-amber-700 bg-amber-50 dark:text-amber-200 dark:bg-amber-500/15",
    },
    {
      id: "reality",
      title: "Treatment Reality Check",
      summary: realitySummary(realityCheck),
      icon: Scale,
      tone: "text-clinical-700 bg-clinical-50 dark:text-clinical-200 dark:bg-clinical-500/15",
    },
    {
      id: "research",
      title: "Discussion-to-Research Matcher",
      summary: researchSummary(researchAlignment),
      icon: FlaskConical,
      tone: "text-purple-700 bg-purple-50 dark:text-purple-200 dark:bg-purple-500/15",
    },
  ];

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">Insight Highlights</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950 dark:text-white">Advanced discussion signals</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Compact AI-assisted signals. Open details only when you need more context.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.id} className="flex min-h-[150px] flex-col rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-start gap-3">
                <span className={`inline-flex h-10 w-10 flex-none items-center justify-center rounded-lg ${card.tone}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold leading-snug text-slate-950 dark:text-white">{card.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{card.summary}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(card.id)}
                className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-lg px-0 pt-3 text-sm font-semibold text-clinical-700 hover:text-clinical-900 dark:text-clinical-200"
              >
                View details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>

      {activeModal === "wish" && <WishTheyKnewModal lessons={lessons} onClose={() => setActiveModal(null)} />}
      {activeModal === "risk" && <RiskRadarModal riskRadar={riskRadar} onClose={() => setActiveModal(null)} />}
      {activeModal === "reality" && <RealityCheckModal realityCheck={realityCheck} onClose={() => setActiveModal(null)} />}
      {activeModal === "research" && <ResearchMatcherModal alignment={researchAlignment} onClose={() => setActiveModal(null)} />}
    </section>
  );
}
