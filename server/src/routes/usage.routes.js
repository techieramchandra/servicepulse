import { Router } from "express";
import {
  getCleanRows,
  filterRows,
  summarize,
  buildTrend,
  buildServiceStats,
  getDataQuality,
  getFilteredDashboard
} from "../utils/dataProcessor.js";

const router = Router();

router.get("/", (req, res) => {
  const rows = filterRows(getCleanRows(), req.query);
  res.json({ data: rows, count: rows.length });
});

router.get("/services", (_req, res) => {
  const services = [...new Set(getCleanRows().map((row) => row.service))].sort();
  res.json({ data: services });
});

router.get("/summary", (req, res) => {
  const dashboard = getFilteredDashboard(req.query);
  res.json(dashboard.summary);
});

router.get("/trend", (req, res) => {
  const dashboard = getFilteredDashboard(req.query);
  res.json({ data: dashboard.trend });
});

router.get("/breakdown", (req, res) => {
  const dashboard = getFilteredDashboard(req.query);
  res.json({ data: dashboard.services });
});

router.get("/quality", (_req, res) => {
  res.json(getDataQuality());
});

export default router;
