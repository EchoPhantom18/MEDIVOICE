import { Search } from "lucide-react";
import { useEffect, useState } from "react";

export default function SearchBar({ initialValue = "", onSearch, disabled = false }) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedValue = value.trim();
    if (trimmedValue) {
      onSearch(trimmedValue);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
      <label className="sr-only" htmlFor="treatment-search">
        Search treatment
      </label>
      <input
        id="treatment-search"
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search Diabetes, Kidney Failure, chemotherapy..."
        className="min-h-14 flex-1 rounded-lg border border-slate-200 bg-white px-5 text-base font-medium text-slate-900 shadow-xl shadow-slate-950/15 outline-none transition placeholder:text-slate-500 focus:border-clinical-500 focus:ring-4 focus:ring-clinical-100 dark:border-white/10 dark:bg-slate-900/90 dark:text-white dark:shadow-slate-950/40 dark:placeholder:text-slate-300 dark:focus:border-mint-500 dark:focus:ring-mint-500/20"
        disabled={disabled}
      />
      <button
        type="submit"
        disabled={disabled}
        className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 font-semibold text-white shadow-xl shadow-emerald-950/25 transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        <Search className="h-5 w-5" aria-hidden="true" />
        Search
      </button>
    </form>
  );
}
