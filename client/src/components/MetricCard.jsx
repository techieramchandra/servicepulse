import { ArrowDownRight, ArrowUpRight, Activity, CircleDollarSign, Gauge } from "lucide-react";

const icons = {
  requests: Activity,
  errors: Gauge,
  cost: CircleDollarSign
};

export default function MetricCard({ type, label, value, helper, tone = "violet" }) {
  const Icon = icons[type] || Activity;
  return (
    <article className="metric-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-zinc-400">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
        </div>
        <div className={`metric-icon ${tone}`}>
          <Icon size={19} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
        <span className="inline-flex items-center gap-1 text-emerald-400">
          <ArrowUpRight size={14} />
          Live dataset
        </span>
        <span>{helper}</span>
      </div>
    </article>
  );
}
