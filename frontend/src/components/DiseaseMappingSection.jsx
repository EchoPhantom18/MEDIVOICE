import { ArrowRightLeft } from "lucide-react";

function titleCase(value = "") {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function DiseaseMappingSection({ mapping }) {
  if (!mapping) {
    return null;
  }

  return (
    <section className="panel border-clinical-200 bg-clinical-50 dark:border-clinical-700/70 dark:bg-clinical-500/10">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-clinical-600 text-white">
          <ArrowRightLeft className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold uppercase text-clinical-700 dark:text-clinical-200">
            Disease-to-Treatment Mapping
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">
            {mapping.disease} mapped to {titleCase(mapping.treatment)}
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700 dark:text-slate-200">
            MediVoice recognized a disease search and opened the corresponding treatment dataset.
            This mapping is for awareness workflows only and does not recommend a treatment.
          </p>
        </div>
      </div>
    </section>
  );
}
