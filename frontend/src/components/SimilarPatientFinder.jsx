import { ChevronDown, ChevronRight, UsersRound } from "lucide-react";
import { useState } from "react";

import { findSimilarPatients } from "../api/client";
import ErrorBox from "./ErrorBox";

const initialFilters = {
  age_group: "36-50",
  disease: "diabetes",
  region: "India",
  treatment: "insulin therapy",
};

export default function SimilarPatientFinder() {
  const [expanded, setExpanded] = useState(false);
  const [filters, setFilters] = useState(initialFilters);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      setResult(await findSimilarPatients(filters));
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Unable to find sample matches.");
    }
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        className="flex w-full flex-col gap-3 text-left sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="flex gap-3">
          <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-mint-50 text-mint-700 dark:bg-mint-500/15 dark:text-mint-200">
            <UsersRound className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-base font-semibold text-slate-950 dark:text-white">Find similar patient experiences</span>
            <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">
              Optional demo/sample-based matching. It does not predict personal outcomes.
            </span>
          </span>
        </span>
        <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">
          {expanded ? "Hide form" : "Open form"}
          {expanded ? <ChevronDown className="h-4 w-4" aria-hidden="true" /> : <ChevronRight className="h-4 w-4" aria-hidden="true" />}
        </span>
      </button>

      {expanded && (
        <>
          <form onSubmit={handleSubmit} className="mt-5 grid gap-3 md:grid-cols-4">
            {Object.entries(filters).map(([key, value]) => (
              <label key={key} className="text-sm font-semibold capitalize text-slate-700 dark:text-slate-200">
                {key.replaceAll("_", " ")}
                <input
                  value={value}
                  onChange={(event) => updateFilter(key, event.target.value)}
                  className="mt-2 min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-clinical-500 focus:ring-4 focus:ring-clinical-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-mint-500/20"
                />
              </label>
            ))}
            <button className="min-h-11 rounded-lg bg-mint-600 px-4 font-semibold text-white hover:bg-mint-700 md:col-span-4" type="submit">
              Find sample experiences
            </button>
          </form>
          <div className="mt-4">
            <ErrorBox message={error} />
          </div>
          {result && (
            <div className="mt-5">
              <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">{result.label}</p>
              <p className="mt-1 font-semibold text-slate-950 dark:text-white">{result.summary.match_count} matching sample experience(s)</p>
              <div className="mt-4 grid gap-3 lg:grid-cols-2">
                {result.matches.map((match) => (
                  <article key={match.source_url} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                    <p className="font-semibold capitalize text-slate-950 dark:text-white">{match.treatment}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{match.age_group} | {match.region} | {match.disease}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-200">{match.patient_text}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
