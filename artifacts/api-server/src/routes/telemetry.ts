import { Router, type IRouter } from "express";
import {
  GetTelemetryQueryParams,
  GetTelemetryResponse,
  GetDashboardSummaryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function generateTelemetryPoints(range: string) {
  const now = Date.now();
  let count: number;
  let intervalMs: number;

  if (range === "7d") {
    count = 7 * 24;
    intervalMs = 3600000;
  } else if (range === "30d") {
    count = 30;
    intervalMs = 86400000;
  } else {
    count = 24;
    intervalMs = 3600000;
  }

  const points = [];
  for (let i = 0; i < count; i++) {
    const ts = new Date(now - (count - 1 - i) * intervalMs);
    const hour = ts.getHours();
    const label =
      range === "30d"
        ? ts.toLocaleDateString("en-US", { month: "short", day: "numeric" })
        : ts.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

    const base = 35 + Math.sin(i * 0.4) * 15;
    const spike = i === Math.floor(count * 0.6) ? 40 : 0;

    points.push({
      timestamp: label,
      aws: Math.min(95, Math.max(10, base + spike + Math.sin(i * 0.3) * 10 + (Math.random() - 0.5) * 8)),
      gcp: Math.min(95, Math.max(10, base - 5 + Math.sin(i * 0.25 + 1) * 12 + (Math.random() - 0.5) * 6)),
      azure: Math.min(95, Math.max(10, base - 10 + Math.sin(i * 0.35 + 2) * 8 + (Math.random() - 0.5) * 5)),
    });
  }
  return points;
}

router.get("/telemetry", async (req, res): Promise<void> => {
  const query = GetTelemetryQueryParams.safeParse(req.query);
  const range = query.success ? (query.data.range ?? "24h") : "24h";

  const points = generateTelemetryPoints(range);
  res.json(
    GetTelemetryResponse.parse({
      range,
      points,
    })
  );
});

router.get("/dashboard/summary", async (_req, res): Promise<void> => {
  res.json(
    GetDashboardSummaryResponse.parse({
      mttr: 12.4,
      mttrChange: -15,
      activeAnomalies: 7,
      anomaliesChange: 3,
      monthlySpend: 48200,
      spendChange: 8,
      carbonFootprint: 127,
      carbonChange: -12,
    })
  );
});

export default router;
