import { useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BadgeCheck,
  BrainCircuit,
  FileSearch,
  GitCompareArrows,
  ListChecks,
  SearchCheck,
  ShieldCheck,
  Stethoscope,
  TableProperties,
  TimerReset,
} from "lucide-react";

import HeroSection from "../components/HeroSection";
import { SAFETY_DISCLAIMER, SAMPLE_TREATMENTS } from "../constants";

const sectionContainerClass = "landing-section";
const footerContainerClass = "landing-footer-section";
const cardClass = "landing-card";
const cardHoverClass = "landing-card-hover";
const chipClass = "landing-chip";

const statCards = [
  {
    value: "8+",
    label: "Treatments",
    icon: SearchCheck,
  },
  {
    value: "Discussion",
    label: "Signals",
    icon: BarChart3,
  },
  {
    value: "Source",
    label: "Traceability",
    icon: TableProperties,
  },
  {
    value: "Misinformation",
    label: "Detection",
    icon: AlertTriangle,
    compact: true,
  },
];

const workSteps = [
  {
    title: "Search a disease or treatment",
    text: "Start with a treatment name or a common disease such as Diabetes, Cancer, or Back Pain.",
    icon: SearchCheck,
  },
  {
    title: "Analyze public discussions",
    text: "Rule-based NLP extracts discussion patterns from the sample patient conversation dataset.",
    icon: BrainCircuit,
  },
  {
    title: "Score source credibility",
    text: "Signals are weighted by platform, source quality, doctor review markers, and misinformation risk.",
    icon: ShieldCheck,
  },
  {
    title: "View structured insights",
    text: "Explore charts, warnings, patient journey timelines, source tables, and comparison views.",
    icon: BarChart3,
  },
];

const diseaseExamples = ["Diabetes", "Cancer", "Kidney Failure", "Back Pain", "Depression"];

const featurePreviewCards = [
  {
    title: "Side Effect Intelligence",
    text: "Separate common side effects from community-reported hidden side effects.",
    tag: "NLP Extraction",
    icon: Stethoscope,
  },
  {
    title: "Recovery Timeline Analytics",
    text: "See most-mentioned recovery periods and recovery probability curves.",
    tag: "Timeline Signals",
    icon: TimerReset,
  },
  {
    title: "Treatment Comparison",
    text: "Compare discussion signals side by side without declaring a medical winner.",
    tag: "Compare View",
    icon: GitCompareArrows,
  },
  {
    title: "Doctor Verification",
    text: "Surface doctor-reviewed sources and filter traceable references by review status.",
    tag: "Verified Sources",
    icon: BadgeCheck,
  },
  {
    title: "Cost Reality Analyzer",
    text: "Summarize reported costs, insurance mentions, and affordability concerns.",
    tag: "Cost Signals",
    icon: FileSearch,
  },
  {
    title: "AI Confidence Meter",
    text: "Label insight confidence using discussion volume, credibility, verification, and risk signals.",
    tag: "Confidence Score",
    icon: ShieldCheck,
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  function searchFor(query) {
    navigate(`/dashboard?query=${encodeURIComponent(query)}`);
  }

  return (
    <>
      <HeroSection />

      <main className="bg-slate-950 text-white">
        <section className="border-b border-slate-800">
          <div className={sectionContainerClass}>
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-mint-100">Why MediVoice?</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                A calmer way to read public treatment discussions
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {statCards.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.label}
                    className={`landing-stat-card ${cardClass} ${cardHoverClass}`}
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <p
                      className={`mt-6 font-extrabold leading-tight text-white ${
                        card.compact ? "text-2xl md:text-[1.65rem]" : "text-3xl"
                      }`}
                    >
                      {card.value}
                    </p>
                    <h3 className="mt-2 text-xl font-bold leading-tight text-slate-100">{card.label}</h3>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800">
          <div className={sectionContainerClass}>
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-clinical-200">How It Works</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                From search to structured insight in four steps
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {workSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <article
                    key={step.title}
                    className={`landing-work-card ${cardClass} ${cardHoverClass}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300">
                        <Icon className="h-8 w-8" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-slate-300">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-2xl font-bold text-white">{step.title}</h3>
                    <p className="mt-4 text-base leading-7 text-slate-300">{step.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800">
          <div className={sectionContainerClass}>
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-mint-100">Try Sample Treatments</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Jump into a treatment intelligence report
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SAMPLE_TREATMENTS.map((treatment) => (
                <button
                  key={treatment}
                  type="button"
                  onClick={() => searchFor(treatment)}
                  className={`${chipClass} capitalize`}
                >
                  <span>{treatment}</span>
                  <ArrowRight className="h-4 w-4 flex-none text-emerald-300" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800">
          <div className={sectionContainerClass}>
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-clinical-200">Popular Disease Searches</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Search a condition and see the mapped treatment dataset
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {diseaseExamples.map((disease) => (
                <button
                  key={disease}
                  type="button"
                  onClick={() => searchFor(disease)}
                  className={chipClass}
                >
                  <span>{disease}</span>
                  <ArrowRight className="h-4 w-4 flex-none text-emerald-300" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800">
          <div className={sectionContainerClass}>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-mint-100">Feature Preview</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Built for safer treatment awareness
              </h2>
              <p className="mt-4 leading-7 text-slate-300">
                MediVoice does not recommend treatments. It summarizes crowdsourced discussion signals only.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featurePreviewCards.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className={`landing-feature-card ${cardClass} ${cardHoverClass}`}
                  >
                    <div>
                      <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{feature.text}</p>
                    </div>
                    <span className="mt-auto inline-flex w-fit rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                      {feature.tag}
                    </span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section>
          <div className={footerContainerClass}>
            <div className="landing-card landing-disclaimer-card">
              <div className="flex gap-3">
                <ListChecks className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{SAFETY_DISCLAIMER}</p>
                  <p className="mt-2 text-sm leading-6 text-amber-100/90">
                    Crowdsourced discussion insights can be incomplete, biased, or inaccurate. Use them as awareness signals only.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
