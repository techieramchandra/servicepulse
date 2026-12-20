import { AlertTriangle, CheckCircle2, Info } from "lucide-react";

export default function Alerts({ quality, services }) {
  const search = services.find((service) => service.service === "search");
  const alerts = [];

  if (quality?.exactDuplicates > 0) {
    alerts.push({
      kind: "warning",
      title: `${quality.exactDuplicates} exact duplicate record detected`,
      detail: "Exact duplicate rows are excluded from dashboard totals."
    });
  }
  if (quality?.negativeCosts?.length > 0) {
    alerts.push({
      kind: "warning",
      title: `${quality.negativeCosts.length} negative cost value found`,
      detail: "Negative cost entries are excluded from cost totals pending validation."
    });
  }
  if (quality?.missingLatency?.length > 0) {
    alerts.push({
      kind: "info",
      title: `${quality.missingLatency.length} records have no P95 latency`,
      detail: "Missing latency values are not treated as zero."
    });
  }
  if (quality?.caseVariants?.length > 0) {
    alerts.push({
      kind: "warning",
      title: `Review service label: ${quality.caseVariants.join(", ")}`,
      detail: "The original label is preserved; confirm whether it represents a separate service."
    });
  }
  if (search && search.errorRate > 2) {
    alerts.push({
      kind: "warning",
      title: "Search service has an elevated error rate",
      detail: `Current filtered error rate is ${search.errorRate.toFixed(2)}%. Investigate the trend; this dashboard does not identify a root cause.`
    });
  }

  return (
    <section className="panel">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="section-title">Signals & data quality</h2>
          <p className="section-subtitle">Items worth checking in the source data</p>
        </div>
        <span className="soft-pill">{alerts.length} signals</span>
      </div>
      <div className="space-y-3">
        {alerts.length ? alerts.map((alert, index) => {
          const Icon = alert.kind === "warning" ? AlertTriangle : Info;
          return (
            <div key={index} className="flex gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5">
              <Icon className={alert.kind === "warning" ? "mt-0.5 shrink-0 text-amber-400" : "mt-0.5 shrink-0 text-sky-400"} size={17} />
              <div>
                <p className="text-sm font-medium text-zinc-200">{alert.title}</p>
                <p className="mt-1 text-xs leading-5 text-zinc-500">{alert.detail}</p>
              </div>
            </div>
          );
        }) : (
          <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm text-emerald-400">
            <CheckCircle2 size={18} /> No data-quality signals for this dataset.
          </div>
        )}
      </div>
    </section>
  );
}
