# ServicePulse — Service Usage & Operations Dashboard

ServicePulse is a full-stack dashboard for exploring service usage, request errors, latency, and estimated operating cost from the supplied `service-usage.json` dataset.

Built as a take-home project for a Full-Stack Engineer role.

## Features

- Overview metrics: total requests, error rate, and total cost.
- Daily traffic chart showing request volume and recorded errors.
- Service breakdown: requests, error rate, average available P95 latency, and cost.
- Filters by service and inclusive start/end dates.
- Data-quality alerts for exact duplicates, missing latency, negative costs, and inconsistent service labels.
- REST API for usage records, summaries, trends, service breakdowns, and data-quality information.
- Automated tests for data processing and metric calculations.

## Tech Stack

**Frontend:** React, Vite, Tailwind CSS v4, Recharts, Lucide React  
**Backend:** Node.js, Express  
**Data source:** Supplied JSON file  
**Testing:** Node.js built-in test runner (`node:test`)

## Project Structure

```text
servicepulse/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── components/
│       │   ├── Alerts.jsx
│       │   ├── MetricCard.jsx
│       │   ├── ServiceTable.jsx
│       │   └── UsageChart.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── package.json
│   ├── src/
│   │   ├── data/service-usage.json
│   │   ├── routes/usage.routes.js
│   │   ├── utils/dataProcessor.js
│   │   └── server.js
│   └── test/dataProcessor.test.js
├── package.json
└── README.md
```

## Requirements

- Node.js 20.19+ or 22.12+
- npm

Check your versions:

```bash
node --version
npm --version
```

## Installation

Open a terminal in the project root (`servicepulse/`) and run:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

## Run the Application

Start the backend and frontend together:

```bash
npm run dev
```

Then open:

- Frontend: http://localhost:5173
- API health check: http://localhost:4000/api/health

The Vite development server proxies `/api` requests to the Express API.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/usage` | Usage records |
| GET | `/api/usage/services` | Available service names |
| GET | `/api/usage/summary` | Aggregated metrics |
| GET | `/api/usage/trend` | Daily request and error totals |
| GET | `/api/usage/breakdown` | Metrics grouped by service |
| GET | `/api/usage/quality` | Data-quality findings |

### Query Parameters

Usage endpoints accept these optional query parameters:

| Parameter | Description | Example |
|---|---|---|
| `service` | Exact service label | `service=search` |
| `startDate` | Inclusive start date (`YYYY-MM-DD`) | `startDate=2026-10-01` |
| `endDate` | Inclusive end date (`YYYY-MM-DD`) | `endDate=2026-10-30` |

Example:

```text
http://localhost:4000/api/usage/summary?service=search&startDate=2026-10-01&endDate=2026-10-30
```

## Metric Definitions

- **Total requests:** sum of the `requests` values in the filtered records.
- **Error rate:** total recorded errors divided by total requests, multiplied by 100.
- **Total cost:** sum of valid, non-negative `cost_usd` values. Negative values are flagged and excluded pending confirmation.
- **Average P95 latency:** arithmetic average of available, non-negative `p95_ms` values. Missing values are ignored, not treated as zero.

These calculations describe the supplied records; they do not establish the cause of an error or latency increase.

## Data Quality and Assumptions

The supplied dataset contains records that require review. The application makes these decisions explicit:

1. **Exact duplicates:** exact duplicate rows are removed from dashboard calculations. Rows with different values are retained.
2. **Service labels:** original labels are preserved. For example, `Payments-API` is not automatically renamed to `payments-api` or another service because the source does not prove they are the same service.
3. **Missing latency:** null `p95_ms` values remain unavailable and are excluded from latency averages.
4. **Negative cost:** negative `cost_usd` values are flagged and excluded from cost totals pending confirmation.
5. **Unexplained anomalies:** unusual values are surfaced for investigation. The dashboard does not invent corrections or claim a root cause.

The source JSON is not modified by the dashboard.

## Run Tests

From the project root:

```bash
npm test
```

The tests cover:
- Exact duplicate removal while retaining non-identical rows.
- Summary calculations with null latency and negative cost.
- Service and date filtering.
- Daily trend aggregation.

## Build the Frontend

```bash
npm run build
```

The production frontend output is generated in `client/dist/`.

## Possible Future Improvements

- Add pagination and server-side sorting for larger datasets.
- Add schema validation when loading or ingesting data.
- Make alert thresholds configurable.
- Add API integration tests and more edge-case tests.
- Add deployment configuration and environment-based CORS settings.
- Confirm ambiguous service labels and unusual cost entries with the data owner before applying corrections.

## Project Note

Before submitting, run the application and tests locally, verify the results against the supplied dataset, and make sure you can explain the API, metric calculations, filtering logic, and data-quality assumptions.
