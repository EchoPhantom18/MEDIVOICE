import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { fetchTreatmentReport } from "../api/client";
import DisclaimerBanner from "../components/DisclaimerBanner";
import ErrorBox from "../components/ErrorBox";
import LoadingSpinner from "../components/LoadingSpinner";
import ReportSections from "../components/ReportSections";

export default function TreatmentReportPage() {
  const { treatment } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    fetchTreatmentReport(treatment)
      .then(setReport)
      .catch((requestError) => {
        const message = requestError.response?.data?.error || "Unable to load this treatment report.";
        setError(message);
      })
      .finally(() => setLoading(false));
  }, [treatment]);

  return (
    <section className="page-shell space-y-6 py-8">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-semibold text-clinical-700 hover:text-clinical-900 dark:text-clinical-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to dashboard
      </Link>

      <div>
        <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">Treatment report</p>
        <h1 className="mt-2 text-3xl font-semibold capitalize text-slate-950 dark:text-white">{treatment}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
          Detailed awareness signals with source references for every extracted discussion.
        </p>
      </div>

      <DisclaimerBanner compact />
      <ErrorBox message={error} />
      {loading && <LoadingSpinner label="Loading report" />}
      {!loading && report && <ReportSections report={report} />}
    </section>
  );
}
