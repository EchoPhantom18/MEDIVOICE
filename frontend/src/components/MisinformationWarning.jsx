import { AlertTriangle } from "lucide-react";

export default function MisinformationWarning({ flags = [] }) {
  if (flags.length === 0) {
    return (
      <section className="panel border-mint-200 bg-mint-50 dark:border-mint-700/50 dark:bg-mint-950/30">
        <div className="flex items-center gap-2 text-mint-800 dark:text-mint-100">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          <h2 className="section-title text-mint-900 dark:text-mint-50">Misinformation Warnings</h2>
        </div>
        <p className="mt-4 text-sm text-mint-800 dark:text-mint-100">No configured misinformation phrases were found.</p>
      </section>
    );
  }

  return (
    <section className="rounded-lg border border-amber-300 bg-amber-50 p-5 shadow-soft dark:border-amber-700/70 dark:bg-amber-950/40">
      <div className="flex items-center gap-2 text-amber-900 dark:text-amber-100">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        <h2 className="section-title text-amber-950 dark:text-amber-100">Misinformation Warnings</h2>
      </div>
      <p className="mt-3 font-semibold text-amber-950 dark:text-amber-100">
        Potential misinformation detected. Verify with a qualified healthcare professional.
      </p>
      <div className="mt-4 space-y-4">
        {flags.map((flag) => (
          <article key={`${flag.source?.url}-${flag.phrases.join("-")}`} className="rounded-lg bg-white p-4 dark:bg-slate-900">
            <p className="text-sm font-semibold uppercase text-amber-700 dark:text-amber-300">{flag.severity} risk</p>
            <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-200">{flag.text_excerpt}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {flag.phrases.map((phrase) => (
                <span key={phrase} className="rounded-lg bg-amber-100 px-2.5 py-1 text-sm font-medium text-amber-900 dark:bg-amber-500/20 dark:text-amber-100">
                  {phrase}
                </span>
              ))}
            </div>
            {flag.source?.url && (
              <a
                href={flag.source.url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-semibold text-clinical-700 hover:text-clinical-900 dark:text-clinical-200"
              >
                {flag.source.title}
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
