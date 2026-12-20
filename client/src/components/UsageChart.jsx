import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend
} from "recharts";

const compact = (value) => new Intl.NumberFormat("en", { notation: "compact" }).format(value);

export default function UsageChart({ data }) {
  return (
    <section className="panel">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="section-title">Traffic overview</h2>
          <p className="section-subtitle">Daily request volume and recorded errors</p>
        </div>
        <span className="soft-pill">Daily</span>
      </div>
      <div className="h-[290px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="requestsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="errorsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fb7185" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#fb7185" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#27272a" strokeDasharray="3 5" vertical={false} />
            <XAxis dataKey="date" tickFormatter={(date) => date.slice(8)} tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={compact} tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} width={42} />
            <Tooltip
              contentStyle={{ background: "#18181b", border: "1px solid #3f3f46", borderRadius: 12, color: "#fff" }}
              labelStyle={{ color: "#a1a1aa" }}
              formatter={(value, name) => [Number(value).toLocaleString(), name]}
            />
            <Legend wrapperStyle={{ color: "#a1a1aa", fontSize: 12 }} />
            <Area type="monotone" dataKey="requests" name="Requests" stroke="#a78bfa" strokeWidth={2.5} fill="url(#requestsFill)" />
            <Area type="monotone" dataKey="errors" name="Errors" stroke="#fb7185" strokeWidth={2} fill="url(#errorsFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
