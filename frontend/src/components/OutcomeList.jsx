import { TrendingUp } from "lucide-react";

function outcomeTone(name = "") {
  const normalized = name.toLowerCase();
  if (normalized.includes("misleading")) {
    return {
      label: "Negative",
      className: "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-100",
    };
  }
  if (normalized.includes("unknown")) {
    return {
      label: "Neutral",
      className: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-100",
    };
  }
  return {
    label: "Positive",
    className: "bg-mint-100 text-mint-700 dark:bg-mint-500/20 dark:text-mint-100",
  };
}

export default function OutcomeList({ items = [] }) {
  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-mint-600 dark:text-mint-300" aria-hidden="true" />
        <h2 className="section-title">Reported Outcomes</h2>
      </div>
      {items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">No outcome signals found.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((item) => {
            const tone = outcomeTone(item.name);
            return (
              <li key={item.name} className="flex flex-col gap-3 rounded-lg bg-mint-50 p-3 dark:bg-mint-500/10 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="font-medium capitalize text-slate-800 dark:text-slate-100">{item.name}</span>
                  <span className={`ml-2 rounded-lg px-2 py-0.5 text-xs font-semibold ${tone.className}`}>
                    {tone.label}
                  </span>
                </div>
                <span className="w-fit rounded-lg bg-mint-100 px-2.5 py-1 text-sm font-semibold text-mint-700 dark:bg-mint-500/20 dark:text-mint-100">
                  {item.count}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
