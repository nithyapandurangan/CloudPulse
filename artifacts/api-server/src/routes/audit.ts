import { Router, type IRouter } from "express";
import { ListAuditLogsQueryParams, ListAuditLogsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const AUDIT_LOG = [
  {
    id: "audit-1",
    timestamp: "2026-05-22T14:32:15Z",
    actionType: "Remediation Executed",
    status: "success",
    actor: "system@cloudpulse",
    details: "Terminated 12 unused EC2 instances in us-east-1",
  },
  {
    id: "audit-2",
    timestamp: "2026-05-22T13:18:42Z",
    actionType: "Anomaly Detected",
    status: "success",
    actor: "ai-engine",
    details: "CPU spike detected with 94% confidence",
  },
  {
    id: "audit-3",
    timestamp: "2026-05-22T12:05:33Z",
    actionType: "Cost Optimization Suggested",
    status: "pending",
    actor: "ai-engine",
    details: "Identified $3,240/month in potential savings",
  },
  {
    id: "audit-4",
    timestamp: "2026-05-22T11:47:19Z",
    actionType: "Policy Update",
    status: "success",
    actor: "admin@company.com",
    details: "Updated auto-remediation threshold to 90%",
  },
  {
    id: "audit-5",
    timestamp: "2026-05-22T10:22:08Z",
    actionType: "Remediation Failed",
    status: "failed",
    actor: "system@cloudpulse",
    details: "Failed to terminate instance: insufficient permissions",
  },
  {
    id: "audit-6",
    timestamp: "2026-05-22T09:15:00Z",
    actionType: "Carbon Analysis",
    status: "success",
    actor: "ai-engine",
    details: "Carbon footprint analysis completed — 127 MT CO2e/month",
  },
  {
    id: "audit-7",
    timestamp: "2026-05-22T08:30:00Z",
    actionType: "Telemetry Sync",
    status: "success",
    actor: "system@cloudpulse",
    details: "Cross-cloud telemetry synced: AWS, GCP, Azure",
  },
];

router.get("/audit", async (req, res): Promise<void> => {
  const query = ListAuditLogsQueryParams.safeParse(req.query);
  const search = query.success ? query.data.search : undefined;

  const filtered = search
    ? AUDIT_LOG.filter(
        (entry) =>
          entry.actionType.toLowerCase().includes(search.toLowerCase()) ||
          entry.details.toLowerCase().includes(search.toLowerCase()) ||
          entry.actor.toLowerCase().includes(search.toLowerCase())
      )
    : AUDIT_LOG;

  res.json(ListAuditLogsResponse.parse(filtered));
});

export default router;
