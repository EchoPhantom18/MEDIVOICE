import { OctagonAlert } from "lucide-react";

export default function CommunityRedFlags({ data }) {
  if (!data) return null;

  return (
    <section className="rounded-lg border border-red-200 bg-red-50 p-5 shadow-soft dark:border-red-800/70 dark:bg-red-950/30">
      <div className="flex items-center gap-2">
        <OctagonAlert className="h-5 w-5 text-red-700 dark:text-red-200" aria-hidden="true" />
        <h2 className="section-title text-red-950 dark:text-red-100">{data.title}</h2>
      </div>
      {data.flags?.length ? (
        <div className="mt-4 space-y-3">
          {data.flags.map((flag) => (
            <article key={`${flag.source?.url}-${flag.phrases.join("-")}`} className="rounded-lg bg-white p-4 dark:bg-slate-900">
              <div className="flex flex-wrap gap-2">
                {flag.phrases.map((phrase) => (
                  <span key={phrase} className="rounded-lg bg-red-100 px-2.5 py-1 text-sm font-semibold text-red-800 dark:bg-red-500/20 dark:text-red-100">
                    {phrase}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-200">{flag.excerpt}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm text-red-900 dark:text-red-100">No tracked common mistake phrases found.</p>
      )}
    </section>
  );
}
