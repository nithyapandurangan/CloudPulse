import { Router, type IRouter } from "express";
import {
  ListRemediationsQueryParams,
  ListRemediationsResponse,
  ApproveRemediationParams,
  ApproveRemediationResponse,
  RejectRemediationParams,
  RejectRemediationResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const REMEDIATIONS = [
  {
    id: "REM-001",
    type: "Resource Termination",
    cloud: "AWS",
    title: "Terminate unused EC2 instances in us-east-1",
    riskLevel: "low",
    terraform: `resource "aws_instance" "unused" {
  count = 0  # Terminate
  # Previously: ami = "ami-12345"
  # instance_type = "t3.large"
}`,
    confidence: 96,
    monthlySavings: 3240,
    status: "pending",
  },
  {
    id: "REM-002",
    type: "Configuration Update",
    cloud: "GCP",
    title: "Increase Cloud Run memory allocation from 512MB to 2GB",
    riskLevel: "medium",
    terraform: `resource "google_cloud_run_service" "apim" {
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
}`,
    confidence: 89,
    monthlySavings: 0,
    status: "in_review",
  },
  {
    id: "REM-003",
    type: "Storage Cleanup",
    cloud: "AWS",
    title: "Delete unattached EBS volumes in us-west-2",
    riskLevel: "low",
    terraform: `resource "aws_ebs_volume" "unattached" {
  count = 0  # Delete all 47 unattached volumes
  # Volumes detached for > 90 days
}`,
    confidence: 99,
    monthlySavings: 890,
    status: "approved",
  },
];

router.get("/remediation", async (req, res): Promise<void> => {
  const query = ListRemediationsQueryParams.safeParse(req.query);
  const statusFilter = query.success ? query.data.status : undefined;

  const filtered = statusFilter
    ? REMEDIATIONS.filter((r) => r.status === statusFilter)
    : REMEDIATIONS;

  res.json(ListRemediationsResponse.parse(filtered));
});

router.post("/remediation/:id/approve", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = ApproveRemediationParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const rem = REMEDIATIONS.find((r) => r.id === params.data.id);
  if (!rem) {
    res.status(404).json({ error: "Remediation not found" });
    return;
  }

  const approved = { ...rem, status: "approved" };
  res.json(ApproveRemediationResponse.parse(approved));
});

router.post("/remediation/:id/reject", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = RejectRemediationParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const rem = REMEDIATIONS.find((r) => r.id === params.data.id);
  if (!rem) {
    res.status(404).json({ error: "Remediation not found" });
    return;
  }

  const rejected = { ...rem, status: "rejected" };
  res.json(RejectRemediationResponse.parse(rejected));
});

export default router;
