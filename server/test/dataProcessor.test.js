import test from "node:test";
import assert from "node:assert/strict";
import {
  getCleanRows,
  summarize,
  filterRows,
  buildTrend
} from "../src/utils/dataProcessor.js";

test("removes exact duplicate rows without removing different rows", () => {
  const rows = [
    { date: "2026-10-01", service: "api", region: "x", requests: 10, errors: 1, p95_ms: 20, cost_usd: 2 },
    { date: "2026-10-01", service: "api", region: "x", requests: 10, errors: 1, p95_ms: 20, cost_usd: 2 },
    { date: "2026-10-01", service: "api", region: "x", requests: 11, errors: 1, p95_ms: 20, cost_usd: 2 }
  ];
  assert.equal(getCleanRows(rows).length, 2);
});

test("summary excludes negative costs and ignores null latency", () => {
  const result = summarize([
    { requests: 100, errors: 5, cost_usd: 10, p95_ms: 20 },
    { requests: 100, errors: 5, cost_usd: -3, p95_ms: null }
  ]);
  assert.equal(result.totalRequests, 200);
  assert.equal(result.errorRate, 5);
  assert.equal(result.totalCost, 10);
  assert.equal(result.averageP95, 20);
});

test("filters by service and inclusive date range", () => {
  const rows = [
    { date: "2026-10-01", service: "api" },
    { date: "2026-10-02", service: "worker" },
    { date: "2026-10-03", service: "api" }
  ];
  assert.equal(filterRows(rows, { service: "api", startDate: "2026-10-02" }).length, 1);
});

test("trend groups records by date", () => {
  const result = buildTrend([
    { date: "2026-10-01", requests: 10, errors: 1 },
    { date: "2026-10-01", requests: 20, errors: 2 }
  ]);
  assert.deepEqual(result, [{ date: "2026-10-01", requests: 30, errors: 3 }]);
});
