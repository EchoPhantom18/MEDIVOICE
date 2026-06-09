import { AlertCircle } from "lucide-react";

export default function ErrorBox({ message }) {
  if (!message) {
    return null;
  }

  return (
    <div className="flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100">
      <AlertCircle className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
      <p className="font-medium">{message}</p>
    </div>
  );
}
