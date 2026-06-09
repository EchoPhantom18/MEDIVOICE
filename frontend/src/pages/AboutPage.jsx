import { Database, HeartPulse, ShieldAlert } from "lucide-react";

import DisclaimerBanner from "../components/DisclaimerBanner";

const sections = [
  {
    title: "What MediVoice Does",
    icon: HeartPulse,
    text: "MediVoice converts public treatment discussions into crowdsourced discussion insights across side effects, outcomes, timelines, sentiment, and combination therapies.",
  },
  {
    title: "How Insights Are Created",
    icon: Database,
    text: "The local demo uses SQLite sample discussions, a transparent rule-based NLP engine, source confidence scoring, misinformation phrase flags, and doctor-reviewed source markers.",
  },
  {
    title: "Safety Boundary",
    icon: ShieldAlert,
    text: "MediVoice is not a diagnosis tool, treatment planner, drug recommender, or substitute for professional clinical guidance.",
  },
];

export default function AboutPage() {
  return (
    <section className="page-shell space-y-8 py-8">
      <div>
        <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">About</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">MediVoice</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
          A healthcare awareness project that makes patient discussion patterns easier to scan while keeping source credibility in view.
        </p>
      </div>

      <DisclaimerBanner />

      <div className="grid gap-5 lg:grid-cols-3">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <article key={section.title} className="panel">
              <Icon className="h-6 w-6 text-mint-600 dark:text-mint-300" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">{section.title}</h2>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{section.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
