import { ShieldAlert } from "lucide-react";

import { SAFETY_DISCLAIMER } from "../constants";

export default function DisclaimerBanner({ compact = false, short = false }) {
  const message = short
    ? "For awareness only. Not medical advice. Always consult a qualified doctor."
    : SAFETY_DISCLAIMER;

  return (
    <div
      className={`flex gap-3 rounded-lg border border-amber-200 bg-amber-50 text-amber-950 shadow-sm dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100 ${
        compact ? "p-3 text-sm" : "p-4"
      }`}
    >
      <ShieldAlert className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
      <p className="font-medium leading-relaxed">{message}</p>
    </div>
  );
}
