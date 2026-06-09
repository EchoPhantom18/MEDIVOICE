import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Bot, Search, ShieldCheck, Sparkles, Stethoscope, TimerReset } from "lucide-react";

import { askTreatmentNavigator, searchTreatment } from "../api/client";
import DiseaseMappingSection from "../components/DiseaseMappingSection";
import DisclaimerBanner from "../components/DisclaimerBanner";
import ErrorBox from "../components/ErrorBox";
import LoadingSpinner from "../components/LoadingSpinner";
import ReportSections from "../components/ReportSections";
import SimilarPatientFinder from "../components/SimilarPatientFinder";

const quickSuggestions = ["Diabetes", "Cancer", "Chemotherapy", "Insulin Therapy", "Physiotherapy"];

const emptyPreviewCards = [
  {
    title: "Side Effects",
    icon: Stethoscope,
  },
  {
    title: "Recovery Timeline",
    icon: TimerReset,
  },
  {
    title: "Source Credibility",
    icon: ShieldCheck,
  },
];

export default function DashboardPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const currentQuery = searchParams.get("query") || "";
  const [smartQuery, setSmartQuery] = useState(currentQuery);
  const [report, setReport] = useState(null);
  const [diseaseMapping, setDiseaseMapping] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [navigatorResult, setNavigatorResult] = useState(null);
  const [navigatorLoading, setNavigatorLoading] = useState(false);
  const [navigatorError, setNavigatorError] = useState("");

  useEffect(() => {
    setSmartQuery(currentQuery);
  }, [currentQuery]);

  useEffect(() => {
    if (currentQuery) {
      runSearch(currentQuery);
    } else {
      setReport(null);
      setDiseaseMapping(null);
      setError("");
    }
  }, [currentQuery]);

  async function runSearch(query) {
    setLoading(true);
    setError("");
    setReport(null);
    setDiseaseMapping(null);

    try {
      const data = await searchTreatment(query);
      if (!data.report) {
        setError(`No treatment discussions found for "${query}".`);
      } else {
        setReport(data.report);
        setDiseaseMapping(data.disease_mapping || null);
      }

    } catch (requestError) {
      const message = requestError.response?.data?.error || "Backend API is not reachable.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(query) {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;
    if (trimmedQuery === currentQuery) {
      runSearch(trimmedQuery);
      return;
    }
    navigate(`/dashboard?query=${encodeURIComponent(trimmedQuery)}`);
  }

  function handleSmartSearch(event) {
    event.preventDefault();
    handleSearch(smartQuery);
  }

  async function handleAskAi() {
    const trimmedQuery = smartQuery.trim();
    if (!trimmedQuery) return;

    setNavigatorLoading(true);
    setNavigatorError("");
    setNavigatorResult(null);

    try {
      setNavigatorResult(await askTreatmentNavigator(trimmedQuery));
    } catch (requestError) {
      setNavigatorError(requestError.response?.data?.error || "Navigator could not answer that query.");
    } finally {
      setNavigatorLoading(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-4 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-clinical-700 dark:text-clinical-200">Dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">Treatment Intelligence Dashboard</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          Search a disease or treatment to view structured discussion insights.
        </p>
      </div>

      <DisclaimerBanner compact short />

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-clinical-600 dark:text-mint-300" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Smart search</h2>
        </div>
        <form onSubmit={handleSmartSearch} className="mt-4 flex flex-col gap-3 md:flex-row">
          <label className="sr-only" htmlFor="dashboard-smart-search">
            Search or ask a question
          </label>
          <input
            id="dashboard-smart-search"
            type="search"
            value={smartQuery}
            onChange={(event) => setSmartQuery(event.target.value)}
            placeholder="Search diabetes, chemotherapy, kidney failure, or ask a question..."
            className="min-h-12 flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-clinical-500 focus:ring-4 focus:ring-clinical-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-mint-500 dark:focus:ring-mint-500/20"
            disabled={loading || navigatorLoading}
          />
          <div className="flex flex-col gap-3 sm:flex-row md:flex-none">
            <button
              type="submit"
              disabled={loading || navigatorLoading}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-clinical-600 px-5 font-semibold text-white transition hover:bg-clinical-700 disabled:cursor-not-allowed disabled:bg-slate-400 dark:bg-mint-600 dark:hover:bg-mint-700"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
              Search
            </button>
            <button
              type="button"
              onClick={handleAskAi}
              disabled={loading || navigatorLoading}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-clinical-200 bg-clinical-50 px-5 font-semibold text-clinical-800 transition hover:border-clinical-300 hover:bg-clinical-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-mint-100 dark:hover:border-mint-600"
            >
              <Bot className="h-5 w-5" aria-hidden="true" />
              Ask AI
            </button>
          </div>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {quickSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => handleSearch(suggestion)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-clinical-300 hover:bg-clinical-50 hover:text-clinical-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-mint-600 dark:hover:text-mint-100"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <ErrorBox message={navigatorError} />
          {navigatorLoading && (
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Navigator is searching discussion signals...</p>
          )}
          {navigatorResult && (
            <div className="mt-4 rounded-xl border border-clinical-200 bg-clinical-50 p-4 dark:border-clinical-700/70 dark:bg-clinical-500/10">
              <p className="text-xs font-semibold uppercase tracking-wide text-clinical-700 dark:text-clinical-200">AI navigator answer</p>
              <h3 className="mt-1 text-lg font-semibold capitalize text-slate-950 dark:text-white">
                Mapped treatment: {navigatorResult.mapped_treatment}
              </h3>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Side effects</p>
                  <p className="mt-1 text-sm capitalize text-slate-600 dark:text-slate-300">
                    {navigatorResult.common_side_effects?.map((item) => item.name).join(", ") || "No signal"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Outcomes</p>
                  <p className="mt-1 text-sm capitalize text-slate-600 dark:text-slate-300">
                    {navigatorResult.outcomes?.map((item) => item.name).join(", ") || "No signal"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Recovery</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {navigatorResult.recovery_timeline || "Varied"}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs font-medium text-amber-900 dark:text-amber-100">{navigatorResult.disclaimer}</p>
            </div>
          )}
        </div>
      </div>

      <SimilarPatientFinder />

      <ErrorBox message={error} />

      {loading && <LoadingSpinner />}

      {!loading && report && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase text-slate-500 dark:text-slate-400">Current report</p>
              <h2 className="text-2xl font-semibold capitalize text-slate-950 dark:text-white">{report.treatment}</h2>
            </div>
            <Link
              to={`/report/${encodeURIComponent(report.treatment)}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-clinical-200 bg-white px-4 font-semibold text-clinical-700 transition hover:border-clinical-400 hover:text-clinical-900 dark:border-clinical-700 dark:bg-slate-900 dark:text-clinical-100"
            >
              Detailed report
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <DiseaseMappingSection mapping={diseaseMapping} />
          <ReportSections report={report} initialTab="Advanced Insights" />
        </div>
      )}

      {!loading && !report && !error && (
        <div className="grid gap-4 md:grid-cols-3">
          {emptyPreviewCards.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-clinical-50 text-clinical-700 dark:bg-mint-500/15 dark:text-mint-200">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-slate-950 dark:text-white">{card.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Search to view insights</p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
