import { Router, type IRouter } from "express";
import {
  ListCostOpportunitiesResponse,
  ApplyCostOpportunityParams,
  ApplyCostOpportunityResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const OPPORTUNITIES = [
  {
    id: "cost-1",
    title: "Underutilized EC2 Instances",
    cloud: "AWS",
    region: "us-east-1",
    description: "4 instances averaging <12% CPU over 30 days. Downsize from m5.2xlarge to m5.large.",
    action: "optimize",
    monthlySavings: 487,
    status: "pending",
  },
  {
    id: "cost-2",
    title: "Orphaned EBS Volumes",
    cloud: "AWS",
    region: "us-west-2",
    description: "11 volumes detached for >60 days (total 2.3 TB). Safe to delete after snapshot.",
    action: "terminate",
    monthlySavings: 213,
    status: "pending",
  },
  {
    id: "cost-3",
    title: "Oversized GCP VMs",
    cloud: "GCP",
    region: "us-central1",
    description: "3 n2-standard-8 VMs at <18% memory utilization. Right-size to n2-standard-4.",
    action: "optimize",
    monthlySavings: 374,
    status: "pending",
  },
  {
    id: "cost-4",
    title: "Reserved Instance Coverage Gap",
    cloud: "AWS",
    region: "Multi-region",
    description: "Stable baseline workload running on-demand. 1-year RI purchase would reduce cost.",
    action: "optimize",
    monthlySavings: 631,
    status: "pending",
  },
];

router.get("/costs/opportunities", async (_req, res): Promise<void> => {
  res.json(ListCostOpportunitiesResponse.parse(OPPORTUNITIES));
});

router.post("/costs/opportunities/:id/apply", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = ApplyCostOpportunityParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const opp = OPPORTUNITIES.find((o) => o.id === params.data.id);
  if (!opp) {
    res.status(404).json({ error: "Cost opportunity not found" });
    return;
  }

  const applied = { ...opp, status: "applied" };
  res.json(ApplyCostOpportunityResponse.parse(applied));
});

export default router;
