import { useEffect, useState } from "react";

import CombinationTherapyCard from "./CombinationTherapyCard";
import CommunityRedFlags from "./CommunityRedFlags";
import ConfidenceMeter from "./ConfidenceMeter";
import ContradictionDetector from "./ContradictionDetector";
import CostAnalyzer from "./CostAnalyzer";
import DoctorVerificationSection from "./DoctorVerificationSection";
import DoctorQuestions from "./DoctorQuestions";
import GeographicInsights from "./GeographicInsights";
import HiddenSideEffects from "./HiddenSideEffects";
import JourneyStoryTimeline from "./JourneyStoryTimeline";
import MisinformationWarning from "./MisinformationWarning";
import OutcomeList from "./OutcomeList";
import RecoveryProbabilityChart from "./RecoveryProbabilityChart";
import RegretScoreCard from "./RegretScoreCard";
import SentimentChart from "./SentimentChart";
import SideEffectsList from "./SideEffectsList";
import SourceTable from "./SourceTable";
import SuccessSignalsCard from "./SuccessSignalsCard";
import TreatmentSummary from "./TreatmentSummary";
import TimelineHeatmap from "./TimelineHeatmap";
import TimelineChart from "./TimelineChart";
import UniqueInsightCards from "./UniqueInsightCards";

const tabs = ["Overview", "Experience", "Trust & Safety", "Advanced Insights"];

export default function ReportSections({ report, initialTab = "Overview" }) {
  const [doctorOnly, setDoctorOnly] = useState(false);
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, report?.treatment]);

  if (!report) {
    return null;
  }

  const advanced = report.advanced_features || {};

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-clinical-200 bg-clinical-50 p-4 text-clinical-950 dark:border-clinical-700/60 dark:bg-clinical-500/10 dark:text-clinical-100">
        <p className="text-sm font-semibold uppercase">Crowdsourced discussion insights</p>
        <p className="mt-1 text-sm">These patterns summarize sample public discussion signals and are not verified medical truth.</p>
      </div>
      <TreatmentSummary report={report} />

      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                activeTab === tab
                  ? "bg-clinical-600 text-white dark:bg-mint-600"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "Overview" && (
        <div className="space-y-6">
          <ConfidenceMeter meter={advanced.confidence_meter} />
          <SuccessSignalsCard signals={advanced.success_signals} />
          <div className="grid gap-6 lg:grid-cols-2">
            <SideEffectsList items={report.common_side_effects} />
            <OutcomeList items={report.outcomes} />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <TimelineChart timelines={report.recovery_timelines} analytics={report.recovery_timeline_analytics} />
            <SentimentChart sentiment={report.sentiment_percentages} />
          </div>
          <CombinationTherapyCard treatment={report.treatment} combinations={report.combination_therapies} />
        </div>
      )}

      {activeTab === "Experience" && (
        <div className="space-y-6">
          <RegretScoreCard regret={advanced.regret_score} />
          <HiddenSideEffects data={advanced.hidden_side_effects} />
          <TimelineHeatmap stages={advanced.experience_heatmap} />
          <RecoveryProbabilityChart data={advanced.recovery_probability} />
          <JourneyStoryTimeline story={advanced.journey_story} />
        </div>
      )}

      {activeTab === "Trust & Safety" && (
        <div className="space-y-6">
          <MisinformationWarning flags={report.misinformation_flags} />
          <CommunityRedFlags data={advanced.community_red_flags} />
          <DoctorQuestions questions={advanced.doctor_questions} />
          <DoctorVerificationSection
            sources={report.source_references}
            doctorOnly={doctorOnly}
            onDoctorOnlyChange={setDoctorOnly}
          />
          <SourceTable sources={report.source_references} doctorOnly={doctorOnly} />
        </div>
      )}

      {activeTab === "Advanced Insights" && (
        <div className="space-y-6">
          <UniqueInsightCards insights={report.unique_insights} />
          <CostAnalyzer cost={advanced.cost_analytics} />
          <GeographicInsights regions={advanced.geographic_insights} />
          <ContradictionDetector data={advanced.contradiction_signals} />
        </div>
      )}
    </div>
  );
}
