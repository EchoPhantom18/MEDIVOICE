import { Bot, Send } from "lucide-react";
import { useState } from "react";

import { askTreatmentNavigator } from "../api/client";
import ErrorBox from "./ErrorBox";

export default function TreatmentNavigator() {
  const [message, setMessage] = useState("I have diabetes, what treatments are discussed?");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      setResult(await askTreatmentNavigator(message.trim()));
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Navigator could not answer that query.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <Bot className="h-5 w-5 text-clinical-600 dark:text-clinical-300" aria-hidden="true" />
        <h2 className="section-title">AI Treatment Navigator</h2>
      </div>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        Ask a plain-language question and MediVoice maps it to sample discussion insights.
      </p>
      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="min-h-12 flex-1 rounded-lg border border-slate-200 bg-white px-4 outline-none focus:border-clinical-500 focus:ring-4 focus:ring-clinical-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-mint-500/20"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-clinical-600 px-5 font-semibold text-white hover:bg-clinical-700 disabled:bg-slate-400 dark:bg-mint-600 dark:hover:bg-mint-700"
        >
          <Send className="h-5 w-5" aria-hidden="true" />
          Ask
        </button>
      </form>
      <div className="mt-4">
        <ErrorBox message={error} />
        {loading && <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Navigator is searching discussion signals...</p>}
      </div>
      {result && (
        <div className="mt-5 rounded-lg border border-clinical-200 bg-clinical-50 p-4 dark:border-clinical-700/70 dark:bg-clinical-500/10">
          <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">Navigator answer</p>
          <h3 className="mt-1 text-xl font-semibold capitalize text-slate-950 dark:text-white">
            Mapped treatment: {result.mapped_treatment}
          </h3>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <div>
              <p className="font-semibold">Common side effects</p>
              <p className="mt-1 text-sm capitalize text-slate-700 dark:text-slate-200">
                {result.common_side_effects?.map((item) => item.name).join(", ") || "No signal"}
              </p>
            </div>
            <div>
              <p className="font-semibold">Outcomes</p>
              <p className="mt-1 text-sm capitalize text-slate-700 dark:text-slate-200">
                {result.outcomes?.map((item) => item.name).join(", ") || "No signal"}
              </p>
            </div>
            <div>
              <p className="font-semibold">Recovery timeline</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{result.recovery_timeline || "Varied"}</p>
            </div>
          </div>
          <p className="mt-4 text-sm font-medium text-amber-900 dark:text-amber-100">{result.disclaimer}</p>
        </div>
      )}
    </section>
  );
}
