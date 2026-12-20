import { useEffect, useMemo, useState } from "react";
import {
     Activity,
     CalendarDays,
     ChevronDown,
     Command,
     RefreshCw,
     Server,
     ShieldCheck,
} from "lucide-react";
import MetricCard from "./components/MetricCard.jsx";
import UsageChart from "./components/UsageChart.jsx";
import ServiceTable from "./components/ServiceTable.jsx";
import Alerts from "./components/Alerts.jsx";
import { usageApi } from "./services/api.js";

const number = (value) =>
     new Intl.NumberFormat("en-US", {
          notation: "compact",
          maximumFractionDigits: 2,
     }).format(value || 0);
const money = (value) =>
     `$${Number(value || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function App() {
     const [services, setServices] = useState([]);
     const [quality, setQuality] = useState(null);
     const [dashboard, setDashboard] = useState({
          summary: null,
          trend: [],
          services: [],
     });
     const [filters, setFilters] = useState({
          service: "all",
          startDate: "2026-10-01",
          endDate: "2026-10-30",
     });
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");

     const load = async (nextFilters = filters) => {
          setLoading(true);
          setError("");
          try {
               const [serviceData, qualityData, dashboardData] =
                    await Promise.all([
                         usageApi.services(),
                         usageApi.quality(),
                         usageApi.dashboard(nextFilters),
                    ]);
               setServices(serviceData.data);
               setQuality(qualityData);
               setDashboard(dashboardData);
          } catch (err) {
               setError(err.message || "Could not load dashboard data.");
          } finally {
               setLoading(false);
          }
     };

     useEffect(() => {
          load();
     }, []);

     const updateFilter = (key, value) => {
          const next = { ...filters, [key]: value };
          setFilters(next);
          load(next);
     };

     const summary = dashboard.summary;
     const dateLabel = useMemo(() => {
          if (!filters.startDate || !filters.endDate)
               return "Custom date range";
          return `${filters.startDate} — ${filters.endDate}`;
     }, [filters.startDate, filters.endDate]);

     return (
          <main className="min-h-screen bg-[#09090b] text-zinc-100">
               <div className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 lg:px-10">
                    <header className="mb-8 flex flex-col justify-between gap-5 border-b border-zinc-800/80 pb-7 md:flex-row md:items-center">
                         <div className="flex items-center gap-4">
                              <div className="brand-mark">
                                   <Activity size={23} strokeWidth={2.3} />
                              </div>
                              <div>
                                   <div className="flex items-center gap-2">
                                        <h1 className="text-xl font-semibold tracking-tight text-white">
                                             ServicePulse
                                        </h1>
                                        <span className="rounded-md border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                                             Ops
                                        </span>
                                   </div>
                                   <p className="mt-1 text-xs text-zinc-500">
                                        Service usage & reliability overview
                                   </p>
                              </div>
                         </div>
                         <div className="flex flex-wrap items-center gap-3">
                              <div className="status-pill">
                                   <span className="status-dot" /> API connected
                              </div>
                              <button
                                   onClick={() => load()}
                                   className="icon-button"
                                   title="Refresh data"
                              >
                                   <RefreshCw size={15} />
                              </button>
                              <div className="hidden items-center gap-2 rounded-lg border border-zinc-800 px-3 py-2 text-xs text-zinc-500 sm:flex">
                                   <Command size={13} /> October 2026 dataset
                              </div>
                         </div>
                    </header>

                    <section className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                         <div>
                              <p className="eyebrow">
                                   Overview / Service analytics
                              </p>
                              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                                   Operations overview
                              </h2>
                              <p className="mt-2 text-sm text-zinc-500">
                                   Monitor request volume, errors, latency, and
                                   service spend.
                              </p>
                         </div>
                         <div className="flex flex-wrap gap-2">
                              <label className="filter-control">
                                   <Server size={14} />
                                   <select
                                        value={filters.service}
                                        onChange={(e) =>
                                             updateFilter(
                                                  "service",
                                                  e.target.value,
                                             )
                                        }
                                   >
                                        <option value="all">
                                             All services
                                        </option>
                                        {services.map((service) => (
                                             <option
                                                  key={service}
                                                  value={service}
                                             >
                                                  {service}
                                             </option>
                                        ))}
                                   </select>
                                   <ChevronDown
                                        size={13}
                                        className="pointer-events-none text-zinc-500"
                                   />
                              </label>
                              <label className="filter-control">
                                   <CalendarDays size={14} />
                                   <input
                                        aria-label="Start date"
                                        type="date"
                                        value={filters.startDate}
                                        onChange={(e) =>
                                             updateFilter(
                                                  "startDate",
                                                  e.target.value,
                                             )
                                        }
                                   />
                              </label>
                              <label className="filter-control">
                                   <CalendarDays size={14} />
                                   <input
                                        aria-label="End date"
                                        type="date"
                                        value={filters.endDate}
                                        onChange={(e) =>
                                             updateFilter(
                                                  "endDate",
                                                  e.target.value,
                                             )
                                        }
                                   />
                              </label>
                         </div>
                    </section>

                    {error && (
                         <div className="mb-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
                              {error} — Make sure the API server is running.
                         </div>
                    )}

                    <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                         <MetricCard
                              type="requests"
                              label="Total requests"
                              value={
                                   summary ? number(summary.totalRequests) : "—"
                              }
                              helper={`${summary?.records ?? 0} records`}
                         />
                         <MetricCard
                              type="errors"
                              label="Error rate"
                              value={
                                   summary
                                        ? `${summary.errorRate.toFixed(2)}%`
                                        : "—"
                              }
                              helper={`${number(summary?.totalErrors)} recorded errors`}
                              tone="rose"
                         />
                         <MetricCard
                              type="cost"
                              label="Total cost"
                              value={summary ? money(summary.totalCost) : "—"}
                              helper="Valid non-negative costs"
                              tone="blue"
                         />
                    </div>

                    <div className="mb-5 grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.85fr)]">
                         <UsageChart data={dashboard.trend} />
                         <Alerts
                              quality={quality}
                              services={dashboard.services}
                         />
                    </div>

                    <ServiceTable rows={dashboard.services} />

                    <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-zinc-800/80 pt-5 text-xs text-zinc-600 sm:flex-row">
                         <p className="flex items-center gap-2">
                              <ShieldCheck size={14} /> Source data is
                              preserved; flagged anomalies are not silently
                              corrected.
                         </p>
                         <p>
                              {dateLabel} ·{" "}
                              {loading ? "Refreshing…" : "Data loaded"}
                         </p>
                    </footer>
               </div>
          </main>
     );
}
