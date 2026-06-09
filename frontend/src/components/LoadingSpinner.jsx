import { LoaderCircle } from "lucide-react";

export default function LoadingSpinner({ label = "Loading insights" }) {
  return (
    <div className="panel flex items-center justify-center gap-3 py-10 text-slate-600 dark:text-slate-300">
      <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
