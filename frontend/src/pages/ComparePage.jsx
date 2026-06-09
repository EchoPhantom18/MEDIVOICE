import { useState } from "react";
import { Search } from "lucide-react";

import { compareTreatments } from "../api/client";
import ComparisonArena from "../components/ComparisonArena";
import DisclaimerBanner from "../components/DisclaimerBanner";
import ErrorBox from "../components/ErrorBox";
import LoadingSpinner from "../components/LoadingSpinner";
import { SAMPLE_TREATMENTS } from "../constants";

export default function ComparePage() {
  const [first, setFirst] = useState("chemotherapy");
  const [second, setSecond] = useState("immunotherapy");
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function runComparison(event) {
    event?.preventDefault();
    if (!first.trim() || !second.trim()) {
      setError("Enter two treatments or mapped diseases to compare.");
      return;
    }

    setLoading(true);
    setError("");
    setComparison(null);

    try {
      setComparison(await compareTreatments(first.trim(), second.trim()));
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Unable to compare treatments.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page-shell space-y-6 py-8">
      <div>
        <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">Compare</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">Treatment Comparison Arena</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
          Compare public discussion signals across sentiment, side effects, cost, recovery, regret, credibility, misinformation, and doctor verification.
        </p>
      </div>

      <DisclaimerBanner />

      <form onSubmit={runComparison} className="panel">
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
          <div>
            <label htmlFor="first-treatment" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              First treatment or disease
            </label>
            <input
              id="first-treatment"
              value={first}
              onChange={(event) => setFirst(event.target.value)}
              className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 bg-white px-4 outline-none transition focus:border-clinical-500 focus:ring-4 focus:ring-clinical-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-mint-500/20"
              list="compare-treatments"
            />
          </div>
          <div>
            <label htmlFor="second-treatment" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Second treatment or disease
            </label>
            <input
              id="second-treatment"
              value={second}
              onChange={(event) => setSecond(event.target.value)}
              className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 bg-white px-4 outline-none transition focus:border-clinical-500 focus:ring-4 focus:ring-clinical-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-mint-500/20"
              list="compare-treatments"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-clinical-600 px-5 font-semibold text-white shadow-sm transition hover:bg-clinical-700 disabled:cursor-not-allowed disabled:bg-slate-400 dark:bg-mint-600 dark:hover:bg-mint-700"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
            Compare
          </button>
        </div>
        <datalist id="compare-treatments">
          {SAMPLE_TREATMENTS.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>
      </form>

      <ErrorBox message={error} />
      {loading && <LoadingSpinner label="Comparing treatments" />}
      {!loading && comparison && <ComparisonArena comparison={comparison} />}
    </section>
  );
}
