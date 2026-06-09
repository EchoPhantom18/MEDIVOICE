import { LineChart as LineIcon } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function RecoveryProbabilityChart({ data = [] }) {
  return (
    <section className="panel">
      <div className="flex items-center gap-2">
        <LineIcon className="h-5 w-5 text-mint-600 dark:text-mint-300" aria-hidden="true" />
        <h2 className="section-title">Recovery Probability Curve</h2>
      </div>
      <div className="mt-5 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
            <XAxis dataKey="period" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value) => `${value}%`} />
            <Bar dataKey="percent" fill="#21a886" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
