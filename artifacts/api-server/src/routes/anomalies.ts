import { Router, type IRouter } from "express";
import {
  ListAnomaliesResponse,
  GetAnomalyParams,
  GetAnomalyResponse,
  DismissAnomalyParams,
  DismissAnomalyResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const ANOMALIES = [
  {
    id: "anomaly-1",
    title: "Unusual CPU Spike Detected",
    severity: "critical",
    confidence: 94,
    cloud: "AWS",
    region: "us-east-1",
    description: "EC2 instances showing 300% above baseline for 45 minutes",
    status: "active",
    detectedAt: "2026-05-22T10:42:00Z",
  },
  {
    id: "anomaly-2",
    title: "Memory Leak Pattern",
    severity: "warning",
    confidence: 87,
    cloud: "GCP",
    region: "us-central1",
    description: "Gradual memory increase in Cloud Run service",
    status: "active",
    detectedAt: "2026-05-22T11:15:00Z",
  },
  {
    id: "anomaly-3",
    title: "Network Latency Increase",
    severity: "medium",
    confidence: 76,
    cloud: "Azure",
    region: "westus2",
    description: "P95 latency increased by 120ms over 2 hours",
    status: "active",
    detectedAt: "2026-05-22T12:00:00Z",
  },
  {
    id: "anomaly-4",
    title: "Disk Space Growing",
    severity: "medium",
    confidence: 82,
    cloud: "AWS",
    region: "eu-west-1",
    description: "RDS storage utilization trending toward capacity",
    status: "active",
    detectedAt: "2026-05-22T12:30:00Z",
  },
  {
    id: "anomaly-5",
    title: "Elevated Error Rate",
    severity: "warning",
    confidence: 91,
    cloud: "GCP",
    region: "europe-west1",
    description: "Cloud Functions error rate jumped from 0.1% to 4.3%",
    status: "active",
    detectedAt: "2026-05-22T13:00:00Z",
  },
  {
    id: "anomaly-6",
    title: "Auto-scaling Not Triggering",
    severity: "warning",
    confidence: 78,
    cloud: "Azure",
    region: "eastus",
    description: "App Service scaling rules not triggering despite high CPU",
    status: "active",
    detectedAt: "2026-05-22T13:20:00Z",
  },
  {
    id: "anomaly-7",
    title: "Database Connection Pool Saturation",
    severity: "critical",
    confidence: 96,
    cloud: "AWS",
    region: "us-east-1",
    description: "RDS connection pool at 98% capacity, connections being refused",
    status: "active",
    detectedAt: "2026-05-22T13:45:00Z",
  },
];

router.get("/anomalies", async (_req, res): Promise<void> => {
  res.json(ListAnomaliesResponse.parse(ANOMALIES));
});

router.get("/anomalies/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetAnomalyParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const anomaly = ANOMALIES.find((a) => a.id === params.data.id);
  if (!anomaly) {
    res.status(404).json({ error: "Anomaly not found" });
    return;
  }

  res.json(GetAnomalyResponse.parse(anomaly));
});

router.post("/anomalies/:id/dismiss", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DismissAnomalyParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const anomaly = ANOMALIES.find((a) => a.id === params.data.id);
  if (!anomaly) {
    res.status(404).json({ error: "Anomaly not found" });
    return;
  }

  const dismissed = { ...anomaly, status: "dismissed" };
  res.json(DismissAnomalyResponse.parse(dismissed));
});

export default router;
