import { Router, type IRouter } from "express";
import {
  GetCarbonSummaryResponse,
  ListCarbonRecommendationsResponse,
  ApproveCarbonRecommendationParams,
  ApproveCarbonRecommendationResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const CARBON_RECOMMENDATIONS = [
  {
    id: "carbon-1",
    title: "Migrate Batch Workloads to Low-Carbon Region",
    currentRegion: "us-east-1",
    currentCloud: "AWS",
    currentInstance: "m5.2xlarge",
    currentIntensity: 287,
    recommendedRegion: "europe-west1",
    recommendedCloud: "GCP",
    recommendedInstance: "e2-standard-4",
    recommendedIntensity: 45,
    carbonReduction: 84,
    costImpact: 1240,
    status: "pending",
  },
  {
    id: "carbon-2",
    title: "Time-Shift Compute to Low-Carbon Hours",
    currentRegion: "us-east-1",
    currentCloud: "AWS",
    currentInstance: null,
    currentIntensity: 287,
    recommendedRegion: "us-east-1",
    recommendedCloud: "AWS",
    recommendedInstance: null,
    recommendedIntensity: 172,
    carbonReduction: 35,
    costImpact: 0,
    status: "pending",
  },
  {
    id: "carbon-3",
    title: "Use Renewable-Powered Regions",
    currentRegion: "Multi-region",
    currentCloud: "AWS",
    currentInstance: null,
    currentIntensity: 210,
    recommendedRegion: "northeurope",
    recommendedCloud: "Azure",
    recommendedInstance: null,
    recommendedIntensity: 42,
    carbonReduction: 65,
    costImpact: 180,
    status: "approved",
  },
];

router.get("/carbon/summary", async (_req, res): Promise<void> => {
  res.json(
    GetCarbonSummaryResponse.parse({
      totalMt: 127,
      monthlyReduction: 12.4,
      avgIntensity: 142,
      cleanestRegion: "northeurope",
      cleanestRegionIntensity: 38,
      byProvider: {
        aws: 58,
        gcp: 31,
        azure: 38,
      },
      trend: [
        { month: "Jan", total: 145, aws: 68, gcp: 37, azure: 40 },
        { month: "Feb", total: 138, aws: 64, gcp: 34, azure: 40 },
        { month: "Mar", total: 133, aws: 61, gcp: 32, azure: 40 },
        { month: "Apr", total: 127, aws: 58, gcp: 31, azure: 38 },
      ],
      regions: [
        { name: "us-east-1", cloud: "AWS", renewablePercent: 65, intensity: 287 },
        { name: "us-west-2", cloud: "AWS", renewablePercent: 72, intensity: 195 },
        { name: "europe-west1", cloud: "GCP", renewablePercent: 95, intensity: 45 },
        { name: "us-central1", cloud: "GCP", renewablePercent: 78, intensity: 124 },
        { name: "westus2", cloud: "Azure", renewablePercent: 42, intensity: 168 },
        { name: "northeurope", cloud: "Azure", renewablePercent: 97, intensity: 38 },
      ],
    })
  );
});

router.get("/carbon/recommendations", async (_req, res): Promise<void> => {
  res.json(ListCarbonRecommendationsResponse.parse(CARBON_RECOMMENDATIONS));
});

router.post("/carbon/recommendations/:id/approve", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = ApproveCarbonRecommendationParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const rec = CARBON_RECOMMENDATIONS.find((r) => r.id === params.data.id);
  if (!rec) {
    res.status(404).json({ error: "Recommendation not found" });
    return;
  }

  const approved = { ...rec, status: "approved" };
  res.json(ApproveCarbonRecommendationResponse.parse(approved));
});

export default router;
