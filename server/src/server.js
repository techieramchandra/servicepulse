// import express from "express";
// import cors from "cors";
// import usageRoutes from "./routes/usage.routes.js";

// const app = express();
// const PORT = process.env.PORT || 4000;

// app.use(cors({ origin: "http://localhost:5173" }));
// app.use(express.json());

// app.get("/api/health", (_req, res) => {
//   res.json({ status: "ok", service: "ServicePulse API" });
// });

// app.use("/api/usage", usageRoutes);

// app.use((err, _req, res, _next) => {
//   console.error(err);
//   res.status(500).json({ message: "Internal server error" });
// });

// app.listen(PORT, () => {
//   console.log(`ServicePulse API running at http://localhost:${PORT}`);
// });

import express from "express";
import cors from "cors";
import usageRoutes from "./routes/usage.routes.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://servicepulse-zeta.vercel.app"
  ]
}));

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    status: "ok",
    message: "ServicePulse API is running"
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "ServicePulse API"
  });
});

app.use("/api/usage", usageRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({
    message: "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`ServicePulse API running at http://localhost:${PORT}`);
});
