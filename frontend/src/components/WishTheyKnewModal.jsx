import { Lightbulb, X } from "lucide-react";

export default function WishTheyKnewModal({ lessons = [], onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <section className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-3">
            <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-mint-100 text-mint-700 dark:bg-mint-500/15 dark:text-mint-200">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">Patient lessons</p>
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">What Patients Wish They Knew Earlier</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {lessons.length > 0 ? (
            lessons.map((lesson) => (
              <div key={lesson} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm leading-6 text-slate-700 dark:text-slate-200">{lesson}</p>
              </div>
            ))
          ) : (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              No strong "wish I knew earlier" phrase pattern was found in this sample.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
