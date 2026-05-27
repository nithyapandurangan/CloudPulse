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
    description: "12 instances with <15% CPU utilization for 30 days",
    action: "terminate",
    monthlySavings: 3240,
    status: "pending",
  },
  {
    id: "cost-2",
    title: "Unattached EBS Volumes",
    cloud: "AWS",
    region: "us-west-2",
    description: "47 volumes detached for more than 90 days",
    action: "terminate",
    monthlySavings: 890,
    status: "pending",
  },
  {
    id: "cost-3",
    title: "Right-size GCP VMs",
    cloud: "GCP",
    region: "us-central1",
    description: "8 VMs with memory utilization below 20%",
    action: "resize",
    monthlySavings: 1560,
    status: "pending",
  },
  {
    id: "cost-4",
    title: "Reserved Instance Opportunity",
    cloud: "AWS",
    region: "Multi-region",
    description: "Stable workload eligible for Reserved Instance discount",
    action: "optimize",
    monthlySavings: 4200,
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
