import { EyeOff } from "lucide-react";

export default function HiddenSideEffects({ data }) {
  if (!data) return null;

  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <EyeOff className="h-5 w-5 text-clinical-600 dark:text-clinical-300" aria-hidden="true" />
        <h2 className="section-title">Hidden Side Effect Detector</h2>
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">{data.label}</p>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
          <h3 className="font-semibold text-slate-950 dark:text-white">Official/common side effects</h3>
          <ul className="mt-3 space-y-2">
            {data.official_or_common_side_effects?.slice(0, 6).map((item) => (
              <li key={item.name} className="flex justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800/70">
                <span className="capitalize">{item.name}</span>
                <span className="font-semibold">{item.count}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-clinical-200 bg-clinical-50 p-4 dark:border-clinical-700/70 dark:bg-clinical-500/10">
          <h3 className="font-semibold text-slate-950 dark:text-white">Community-reported side effects</h3>
          <ul className="mt-3 space-y-2">
            {data.community_reported_side_effects?.length ? (
              data.community_reported_side_effects.slice(0, 6).map((item) => (
                <li key={item.name} className="flex justify-between rounded-lg bg-white px-3 py-2 dark:bg-slate-900">
                  <span className="capitalize">{item.name}</span>
                  <span className="font-semibold">{item.count}</span>
                </li>
              ))
            ) : (
              <li className="text-sm text-slate-500 dark:text-slate-400">No hidden side effect signals found.</li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
