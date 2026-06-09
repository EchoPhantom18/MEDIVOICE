import { Stethoscope } from "lucide-react";

export default function SideEffectsList({ items = [] }) {
  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <Stethoscope className="h-5 w-5 text-clinical-600 dark:text-clinical-300" aria-hidden="true" />
        <h2 className="section-title">Common Side Effects</h2>
      </div>
      {items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">No side effect signals found.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.name} className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70">
              <span className="font-medium capitalize text-slate-800 dark:text-slate-100">{item.name}</span>
              <span className="rounded-lg bg-clinical-100 px-2.5 py-1 text-sm font-semibold text-clinical-700 dark:bg-clinical-500/20 dark:text-clinical-100">
                {item.count}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
