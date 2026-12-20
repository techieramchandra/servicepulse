import { ArrowUpDown } from "lucide-react";

const money = (value) => `$${Number(value || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function ServiceTable({ rows }) {
  return (
    <section className="panel overflow-hidden">
      <div className="mb-5 flex items-start justify-between">
        <div>
          <h2 className="section-title">Service breakdown</h2>
          <p className="section-subtitle">Performance across the selected period</p>
        </div>
        <span className="soft-pill">{rows.length} services</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-xs uppercase tracking-wider text-zinc-500">
              <th className="pb-3 font-medium">Service</th>
              <th className="pb-3 text-right font-medium">Requests</th>
              <th className="pb-3 text-right font-medium">Error rate</th>
              <th className="pb-3 text-right font-medium">Avg. P95</th>
              <th className="pb-3 text-right font-medium">Cost</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.service} className="border-b border-zinc-800/70 last:border-0 px-2">
                <td className="py-4 px-2 font-medium text-zinc-200">
                  <span className="mr-3 inline-block h-2 w-2 rounded-full bg-violet-400" />
                  {row.service}
                </td>
                <td className="py-4 text-right tabular-nums text-zinc-300">{row.requests.toLocaleString("en-US")}</td>
                <td className="py-4 text-right tabular-nums">
                  <span className={row.errorRate > 2 ? "text-rose-400" : "text-zinc-300"}>{row.errorRate.toFixed(2)}%</span>
                </td>
                <td className="py-4 text-right tabular-nums text-zinc-300">{row.averageP95 == null ? "—" : `${Math.round(row.averageP95)} ms`}</td>
                <td className="py-4 text-right tabular-nums text-zinc-300">{money(row.cost)}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan="5" className="py-10 text-center text-zinc-500">No records match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
