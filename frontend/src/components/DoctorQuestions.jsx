import { HelpCircle } from "lucide-react";

export default function DoctorQuestions({ questions = [] }) {
  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <HelpCircle className="h-5 w-5 text-clinical-600 dark:text-clinical-300" aria-hidden="true" />
        <h2 className="section-title">Questions to Ask Doctor</h2>
      </div>
      <ul className="mt-5 grid gap-3 md:grid-cols-2">
        {questions.map((question) => (
          <li key={question} className="rounded-lg border border-slate-200 bg-slate-50 p-4 font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-100">
            {question}
          </li>
        ))}
      </ul>
    </section>
  );
}
