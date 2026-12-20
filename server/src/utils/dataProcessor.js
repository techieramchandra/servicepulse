import sourceRows from "../data/service-usage.json" with { type: "json" };

const sameRow = (a, b) =>
  a.date === b.date &&
  a.service === b.service &&
  a.region === b.region &&
  a.requests === b.requests &&
  a.errors === b.errors &&
  a.p95_ms === b.p95_ms &&
  a.cost_usd === b.cost_usd;

export function getCleanRows(rows = sourceRows) {
  const unique = [];
  const seen = new Set();

  for (const row of rows) {
    const key = JSON.stringify(row);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push({ ...row });
  }

  return unique;
}

export function filterRows(rows, { service, startDate, endDate } = {}) {
  return rows.filter((row) => {
    if (service && service !== "all" && row.service !== service) return false;
    if (startDate && row.date < startDate) return false;
    if (endDate && row.date > endDate) return false;
    return true;
  });
}

export function summarize(rows) {
  const requests = rows.reduce((sum, row) => sum + Number(row.requests || 0), 0);
  const errors = rows.reduce((sum, row) => sum + Number(row.errors || 0), 0);
  const validCosts = rows
    .map((row) => Number(row.cost_usd))
    .filter((cost) => Number.isFinite(cost) && cost >= 0);
  const totalCost = validCosts.reduce((sum, cost) => sum + cost, 0);
  const latencyValues = rows
    .map((row) => row.p95_ms)
    .filter((value) => Number.isFinite(value) && value >= 0);

  return {
    totalRequests: requests,
    totalErrors: errors,
    errorRate: requests ? (errors / requests) * 100 : 0,
    totalCost,
    averageP95: latencyValues.length
      ? latencyValues.reduce((sum, value) => sum + value, 0) / latencyValues.length
      : null,
    records: rows.length
  };
}

export function buildTrend(rows) {
  const byDate = new Map();

  for (const row of rows) {
    const current = byDate.get(row.date) || { date: row.date, requests: 0, errors: 0 };
    current.requests += Number(row.requests || 0);
    current.errors += Number(row.errors || 0);
    byDate.set(row.date, current);
  }

  return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
}

export function buildServiceStats(rows) {
  const byService = new Map();

  for (const row of rows) {
    const current = byService.get(row.service) || {
      service: row.service,
      requests: 0,
      errors: 0,
      cost: 0,
      latencyTotal: 0,
      latencyCount: 0,
      records: 0
    };

    current.requests += Number(row.requests || 0);
    current.errors += Number(row.errors || 0);
    current.records += 1;

    if (Number.isFinite(row.cost_usd) && row.cost_usd >= 0) {
      current.cost += row.cost_usd;
    }

    if (Number.isFinite(row.p95_ms) && row.p95_ms >= 0) {
      current.latencyTotal += row.p95_ms;
      current.latencyCount += 1;
    }

    byService.set(row.service, current);
  }

  return [...byService.values()]
    .map((item) => ({
      ...item,
      errorRate: item.requests ? (item.errors / item.requests) * 100 : 0,
      averageP95: item.latencyCount ? item.latencyTotal / item.latencyCount : null
    }))
    .sort((a, b) => b.requests - a.requests);
}

export function getDataQuality(rows = sourceRows) {
  const cleanRows = getCleanRows(rows);
  const exactDuplicates = rows.length - cleanRows.length;
  const negativeCosts = rows.filter((row) => Number(row.cost_usd) < 0);
  const missingLatency = rows.filter((row) => row.p95_ms == null);
  const serviceNames = [...new Set(rows.map((row) => row.service))];
  const caseVariants = serviceNames.filter((name) => name !== name.toLowerCase());
  const dateSet = [...new Set(rows.map((row) => row.date))].sort();
  const services = [...new Set(rows.map((row) => row.service.toLowerCase()))];
  const missingPairs = [];

  for (const date of dateSet) {
    for (const service of services) {
      const exists = rows.some(
        (row) => row.date === date && row.service.toLowerCase() === service
      );
      if (!exists) missingPairs.push({ date, service });
    }
  }

  return {
    sourceRecords: rows.length,
    usableRecords: cleanRows.length,
    exactDuplicates,
    negativeCosts,
    missingLatency,
    caseVariants,
    missingPairs
  };
}

export function getFilteredDashboard(query = {}) {
  const rows = filterRows(getCleanRows(), query);
  return {
    rows,
    summary: summarize(rows),
    trend: buildTrend(rows),
    services: buildServiceStats(rows)
  };
}
