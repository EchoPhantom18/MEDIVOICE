import { GitMerge } from "lucide-react";

function titleCase(value = "") {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function CombinationTherapyCard({ treatment = "", combinations = [] }) {
  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <GitMerge className="h-5 w-5 text-clinical-600 dark:text-clinical-300" aria-hidden="true" />
        <h2 className="section-title">Combination Therapies</h2>
      </div>
      {combinations.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">No combination therapy signals found.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {combinations.map((item) => (
            <li key={item.name} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  {titleCase(treatment)} + {titleCase(item.name)}
                </span>
                <span className="text-sm text-slate-500 dark:text-slate-400">{item.count} mention</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
