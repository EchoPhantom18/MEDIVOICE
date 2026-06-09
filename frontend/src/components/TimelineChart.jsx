import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

function timelineToWeeks(timeline = "") {
  const normalized = timeline.toLowerCase();
  const numbers = normalized.match(/\d+/g)?.map(Number) || [];
  if (numbers.length === 0) {
    return 0;
  }
  const average = numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
  return normalized.includes("month") ? average * 4 : average;
}

export default function TimelineChart({ timelines = [], analytics = null }) {
  const data = analytics?.items?.length
    ? analytics.items.map((item) => ({
        name: item.timeline,
        weeks: item.weeks || timelineToWeeks(item.timeline),
        count: item.count,
      }))
    : timelines.map((item, index) => ({
        name: item.timeline,
        weeks: item.weeks || timelineToWeeks(item.timeline),
        count: 1,
        source: item.source?.title || `Source ${index + 1}`,
      }));

  return (
    <section className="panel">
      <h2 className="section-title">Recovery Timeline Analytics</h2>
      {analytics?.most_mentioned && (
        <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Most mentioned recovery period: <span className="text-clinical-700 dark:text-clinical-200">{analytics.most_mentioned}</span>
        </p>
      )}
      {data.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">No timeline signals found.</p>
      ) : (
        <div className="mt-5 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} label={{ value: "Weeks", angle: -90, position: "insideLeft" }} />
              <Tooltip formatter={(value, name) => [name === "count" ? value : `${value} weeks`, name === "count" ? "Mentions" : "Estimated"]} />
              <Bar dataKey="weeks" fill="#2488d8" radius={[6, 6, 0, 0]} />
              <Bar dataKey="count" fill="#21a886" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
