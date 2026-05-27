import { Router, type IRouter } from "express";
import {
  GetRcaParams,
  GetRcaResponse,
  SendChatMessageBody,
  SendChatMessageResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const RCA_DATA: Record<string, object> = {
  "anomaly-1": {
    anomalyId: "anomaly-1",
    severity: "critical",
    confidence: 94,
    duration: "45 mins",
    affectedCount: 12,
    primaryCause:
      "Runaway background job in production deployment initiated at 10:42 AM. The job was triggered by a recent code deployment (v2.4.3) that introduced an inefficient database query loop affecting 12 EC2 instances in the us-east-1 region.",
    contributingFactors: [
      {
        title: "Database Query Inefficiency",
        description:
          "N+1 query pattern introduced in recent deployment executing 15,000+ queries per request",
      },
      {
        title: "Auto-scaling Threshold Misconfiguration",
        description:
          "Current threshold set at 85% CPU prevents timely scaling response",
      },
      {
        title: "Missing Query Timeout Configuration",
        description:
          "No query timeout set allowing runaway queries to consume resources",
      },
    ],
    timeline: [
      { timestamp: "10:00", value: 28 },
      { timestamp: "10:15", value: 32 },
      { timestamp: "10:30", value: 35 },
      { timestamp: "10:42", value: 45 },
      { timestamp: "10:45", value: 78 },
      { timestamp: "10:48", value: 142 },
      { timestamp: "11:00", value: 138 },
      { timestamp: "11:15", value: 125 },
      { timestamp: "11:30", value: 98 },
      { timestamp: "11:45", value: 72 },
      { timestamp: "12:00", value: 48 },
    ],
    remediations: [
      {
        priority: "high",
        title: "Rollback to Previous Deployment (v2.4.2)",
        description:
          "Immediately rollback to stable version to eliminate inefficient query pattern",
        expectedRecovery: "2-3 mins",
      },
      {
        priority: "medium",
        title: "Adjust Auto-scaling Threshold to 70%",
        description:
          "Lower threshold to enable faster scaling response to traffic spikes",
        expectedRecovery: "Preventative",
      },
      {
        priority: "low",
        title: "Implement Database Query Timeout (30s)",
        description:
          "Add query timeout to prevent runaway queries from consuming resources",
        expectedRecovery: "Long-term",
      },
    ],
    evidence: {
      logs: [
        "[2026-05-22 10:42:13] INFO  - Deployment v2.4.3 initiated",
        "[2026-05-22 10:43:28] WARN  - CPU usage rising: 68%",
        "[2026-05-22 10:45:42] ERROR - Database connection pool exhausted",
        "[2026-05-22 10:47:15] ERROR - Query execution timeout: SELECT * FROM users...",
        "[2026-05-22 10:48:33] CRITICAL - CPU usage critical: 142%",
        "[2026-05-22 10:52:19] WARN  - Multiple instance health checks failing",
      ],
      dbQueriesPerSec: 15247,
      avgResponseTime: 8.4,
      errorRate: 23,
    },
  },
};

const DEFAULT_RCA = {
  anomalyId: "unknown",
  severity: "warning",
  confidence: 78,
  duration: "30 mins",
  affectedCount: 3,
  primaryCause:
    "Analysis in progress. Preliminary data suggests resource contention in the affected region.",
  contributingFactors: [
    {
      title: "Resource Contention",
      description: "Multiple services competing for limited compute resources",
    },
    {
      title: "Configuration Drift",
      description: "Service configuration diverged from baseline",
    },
  ],
  timeline: [
    { timestamp: "T-30m", value: 20 },
    { timestamp: "T-20m", value: 35 },
    { timestamp: "T-10m", value: 55 },
    { timestamp: "T-5m", value: 72 },
    { timestamp: "T-0m", value: 85 },
  ],
  remediations: [
    {
      priority: "high",
      title: "Investigate Resource Usage",
      description: "Review resource consumption patterns across affected services",
      expectedRecovery: "TBD",
    },
  ],
  evidence: {
    logs: [
      "[Analysis] Scanning logs across cloud providers...",
      "[Analysis] Correlating metrics with anomaly timeline...",
      "[Analysis] Root cause identification in progress",
    ],
    dbQueriesPerSec: 0,
    avgResponseTime: 0,
    errorRate: 0,
  },
};

router.get("/rca/:anomalyId", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.anomalyId)
    ? req.params.anomalyId[0]
    : req.params.anomalyId;
  const params = GetRcaParams.safeParse({ anomalyId: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const rca = RCA_DATA[params.data.anomalyId] ?? {
    ...DEFAULT_RCA,
    anomalyId: params.data.anomalyId,
  };

  res.json(GetRcaResponse.parse(rca));
});

const CHAT_RESPONSES: Record<string, string> = {
  default: `I've analyzed logs across AWS, GCP, and Azure. Here's what I found:

**Root Cause:** GCP Cloud Run container OOM (Out of Memory)

**Timeline:**
1. 10:35 AM — GCP Cloud Run memory reached 512MB limit
2. 10:36 AM — Container crashed, triggered restart
3. 10:37 AM — AWS Lambda retry storm began
4. 10:42 AM — Azure APIM timeout during dependency restart

**Recommendation:** Increase Cloud Run memory allocation from 512MB → 2GB

\`\`\`hcl
resource "google_cloud_run_service" "apim" {
  template {
    spec {
      containers {
        resources {
          limits = {
            memory = "2Gi"  # was: "512Mi"
          }
        }
      }
    }
  }
}
\`\`\`

Would you like me to create a remediation PR?`,
};

function generateChatResponse(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes("cpu") && lower.includes("spike")) {
    return `Analyzing CPU spike patterns across your cloud infrastructure...

**Finding:** Elevated CPU detected in **AWS us-east-1** — 12 EC2 instances averaging 142% of baseline.

**Root Cause:** Inefficient N+1 query pattern deployed in v2.4.3 at 10:42 AM.

**Immediate Action:** Roll back to v2.4.2 to restore normal operation.

**Long-term Fix:** Add database query timeout (30s) and optimize query patterns.

Confidence: **94%** | Estimated recovery: **2-3 minutes** post-rollback`;
  }

  if (lower.includes("cost")) {
    return `Analyzing cost anomalies across your cloud environments...

**This Week's Cost Anomalies:**
- 12 underutilized EC2 instances in us-east-1 — **$3,240/month** savings available
- 47 unattached EBS volumes in us-west-2 — **$890/month** savings available
- 8 oversized GCP VMs in us-central1 — **$1,560/month** savings available

**Total Potential Savings: $5,690/month**

Shall I generate Terraform plans to execute these optimizations?`;
  }

  if (lower.includes("carbon")) {
    return `Analyzing carbon optimization opportunities...

**Current Footprint:** 127 MT CO2e/month

**Top Recommendations:**
1. Migrate batch workloads from us-east-1 (287 gCO2eq/kWh) to europe-west1 (45 gCO2eq/kWh) — **84% carbon reduction**
2. Time-shift compute workloads to 2-6 AM when grid carbon intensity is 40% lower — **35% carbon reduction**
3. Prioritize northeurope and europe-west1 regions for new deployments — **65% carbon reduction**

Applying all recommendations would reduce your footprint to approximately **38 MT CO2e/month**.`;
  }

  if (lower.includes("outage") || lower.includes("may 22")) {
    return `Investigating the May 22 incident...

**Incident Summary:** Multi-service cascade triggered by GCP Cloud Run OOM

**Timeline:**
- 10:35 AM — Cloud Run memory limit reached (512MB)
- 10:36 AM — Container restart loop began
- 10:37 AM — AWS Lambda retry storm: 15,247 req/sec
- 10:42 AM — Azure APIM connection pool exhausted
- 10:48 AM — CPU peaked at 142% across 12 EC2 instances
- 11:30 AM — Gradual recovery after manual intervention

**MTTR:** 52 minutes | **Impact:** 3 cloud providers, 47,000 users

**Prevention:** Memory limit increase + circuit breaker pattern`;
  }

  return CHAT_RESPONSES.default;
}

router.post("/chat", async (req, res): Promise<void> => {
  const parsed = SendChatMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const response = generateChatResponse(parsed.data.message);
  const now = new Date();
  const timestamp = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  res.json(
    SendChatMessageResponse.parse({
      message: response,
      timestamp,
    })
  );
});

export default router;
