import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = {
  positive: "#21a886",
  neutral: "#2488d8",
  negative: "#f59e0b",
};

export default function SentimentChart({ sentiment = {} }) {
  const data = Object.entries(sentiment).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <section className="panel">
      <h2 className="section-title">Sentiment Analysis</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {data.map((item) => (
          <div key={item.name} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70">
            <p className="text-sm font-semibold capitalize text-slate-500 dark:text-slate-400">{item.name}</p>
            <p className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">{item.value}%</p>
          </div>
        ))}
      </div>
      <div className="mt-5 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={62} outerRadius={96} paddingAngle={4}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name] || "#94a3b8"} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}%`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
