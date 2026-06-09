import { BadgeCheck, Filter } from "lucide-react";

export default function DoctorVerificationSection({ sources = [], doctorOnly, onDoctorOnlyChange }) {
  const verifiedSources = sources.filter((source) => source.doctor_verified);

  return (
    <section className="panel">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-mint-600 dark:text-mint-300" aria-hidden="true" />
            <h2 className="section-title">Doctor Verification</h2>
          </div>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
            Doctor-reviewed badges mark sample sources that include a review signal in this demo dataset.
          </p>
        </div>
        <label className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100">
          <input
            type="checkbox"
            checked={doctorOnly}
            onChange={(event) => onDoctorOnlyChange(event.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-clinical-600 focus:ring-clinical-500"
          />
          <Filter className="h-4 w-4" aria-hidden="true" />
          Show only doctor-reviewed sources
        </label>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[240px_1fr]">
        <div className="rounded-lg bg-mint-50 p-4 dark:bg-mint-500/10">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Doctor-reviewed source count</p>
          <p className="mt-2 text-4xl font-semibold text-mint-800 dark:text-mint-100">{verifiedSources.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
          <p className="text-sm font-semibold uppercase text-slate-500 dark:text-slate-400">Verified badges</p>
          {verifiedSources.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">No doctor-reviewed sources in this report.</p>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              {verifiedSources.map((source) => (
                <span
                  key={source.url}
                  className="inline-flex items-center gap-1 rounded-lg bg-mint-100 px-3 py-1.5 text-sm font-semibold text-mint-800 dark:bg-mint-500/20 dark:text-mint-100"
                >
                  <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                  {source.title}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
