import {
  Anomaly,
  DashboardSummary,
  CostOpportunity,
  CarbonSummary,
  CarbonRecommendation,
  Remediation,
  AuditEntry,
  RcaResult
} from "@workspace/api-client-react";
import { format } from "date-fns";

export const MOCK_DASHBOARD_SUMMARY: DashboardSummary = {
  mttr: 12.4,
  mttrChange: -15,
  activeAnomalies: 7,
  anomaliesChange: 3,
  monthlySpend: 48200,
  spendChange: 8,
  carbonFootprint: 127,
  carbonChange: -12,
};

export const MOCK_ANOMALIES: Anomaly[] = [
  {
    id: "anomaly-1",
    title: "Unusual CPU Spike Detected",
    severity: "critical",
    confidence: 94,
    cloud: "AWS",
    region: "us-east-1",
    description: "EC2 instances showing 300% above baseline for 45 minutes",
    status: "active",
    detectedAt: new Date().toISOString(),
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
    detectedAt: new Date(Date.now() - 3600000).toISOString(),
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
    detectedAt: new Date(Date.now() - 7200000).toISOString(),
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
    detectedAt: new Date(Date.now() - 8640000).toISOString(),
  },
];

export const MOCK_COST_OPPORTUNITIES: CostOpportunity[] = [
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

export const MOCK_CARBON_SUMMARY: CarbonSummary = {
  totalMt: 127.0,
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
    { month: "Jan", total: 145, aws: 65, gcp: 35, azure: 45 },
    { month: "Feb", total: 140, aws: 62, gcp: 35, azure: 43 },
    { month: "Mar", total: 135, aws: 60, gcp: 33, azure: 42 },
    { month: "Apr", total: 127, aws: 58, gcp: 31, azure: 38 },
  ],
  regions: [
    { name: "us-east-1", cloud: "AWS", renewablePercent: 65, intensity: 287 },
    { name: "us-west-2", cloud: "AWS", renewablePercent: 78, intensity: 195 },
    { name: "europe-west1", cloud: "GCP", renewablePercent: 92, intensity: 45 },
    { name: "us-central1", cloud: "GCP", renewablePercent: 87, intensity: 124 },
    { name: "westus2", cloud: "Azure", renewablePercent: 42, intensity: 168 },
    { name: "northeurope", cloud: "Azure", renewablePercent: 95, intensity: 38 },
  ],
};

export const MOCK_CARBON_RECOMMENDATIONS: CarbonRecommendation[] = [
  {
    id: "rec-1",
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
    id: "rec-2",
    title: "Time-Shift Compute to Low-Carbon Hours",
    currentRegion: "us-east-1",
    currentCloud: "AWS",
    currentInstance: "Running 24/7",
    currentIntensity: 287,
    recommendedRegion: "us-east-1",
    recommendedCloud: "AWS",
    recommendedInstance: "Schedule 2-6 AM",
    recommendedIntensity: 172,
    carbonReduction: 35,
    costImpact: 0,
    status: "pending",
  },
  {
    id: "rec-3",
    title: "Use Renewable-Powered Regions",
    currentRegion: "Multi-region deployment",
    currentCloud: "Multiple",
    currentInstance: null,
    currentIntensity: 210,
    recommendedRegion: "europe-west1, northeurope",
    recommendedCloud: "GCP, Azure",
    recommendedInstance: null,
    recommendedIntensity: 42,
    carbonReduction: 65,
    costImpact: 180,
    status: "approved",
  },
];

export const MOCK_REMEDIATIONS: Remediation[] = [
  {
    id: "REM-001",
    title: "Terminate unused EC2 instances in us-east-1",
    type: "Resource Termination",
    cloud: "AWS",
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
];

export const MOCK_AUDIT_LOGS: AuditEntry[] = [
  {
    id: "audit-1",
    timestamp: "2026-05-22 14:32:15",
    actionType: "Remediation Executed",
    status: "success",
    actor: "system@cloudpulse",
    details: "Terminated 12 unused EC2 instances in us-east-1",
  },
  {
    id: "audit-2",
    timestamp: "2026-05-22 13:18:42",
    actionType: "Anomaly Detected",
    status: "success",
    actor: "ai-engine",
    details: "CPU spike detected with 94% confidence",
  },
  {
    id: "audit-3",
    timestamp: "2026-05-22 12:05:33",
    actionType: "Cost Optimization Suggested",
    status: "pending",
    actor: "ai-engine",
    details: "Identified $3,240/month in potential savings",
  },
  {
    id: "audit-4",
    timestamp: "2026-05-22 11:47:19",
    actionType: "Policy Update",
    status: "success",
    actor: "admin@company.com",
    details: "Updated auto-remediation threshold to 90%",
  },
  {
    id: "audit-5",
    timestamp: "2026-05-22 10:22:08",
    actionType: "Remediation Failed",
    status: "failed",
    actor: "system@cloudpulse",
    details: "Failed to terminate instance: insufficient permissions",
  },
];

export const MOCK_RCA: RcaResult = {
  anomalyId: "anomaly-1",
  severity: "critical",
  confidence: 94,
  duration: "45 mins",
  affectedCount: 12,
  primaryCause: "Runaway background job in production deployment initiated at 10:42 AM. The job was triggered by a recent code deployment (v2.4.3) that introduced an inefficient database query loop affecting 12 EC2 instances in the us-east-1 region.",
  contributingFactors: [
    { title: "Database Query Inefficiency", description: "N+1 query pattern introduced in recent deployment executing 15,000+ queries per request" },
    { title: "Auto-scaling Threshold Misconfiguration", description: "Current threshold set at 85% CPU prevents timely scaling response" },
    { title: "Missing Query Timeout Configuration", description: "No query timeout set allowing runaway queries to consume resources" },
  ],
  timeline: [
    { timestamp: "10:00", value: 30 },
    { timestamp: "10:15", value: 32 },
    { timestamp: "10:30", value: 35 },
    { timestamp: "10:45", value: 142 },
    { timestamp: "11:00", value: 138 },
    { timestamp: "11:15", value: 110 },
    { timestamp: "11:30", value: 85 },
    { timestamp: "11:45", value: 60 },
    { timestamp: "12:00", value: 40 },
  ],
  remediations: [
    {
      title: "Rollback to Previous Deployment (v2.4.2)",
      description: "Immediately rollback to stable version to eliminate inefficient query pattern",
      priority: "high",
      expectedRecovery: "2-3 mins"
    },
    {
      title: "Adjust Auto-scaling Threshold to 70%",
      description: "Lower threshold to enable faster scaling response to traffic spikes",
      priority: "medium",
      expectedRecovery: "Preventative"
    },
    {
      title: "Implement Database Query Timeout (30s)",
      description: "Add query timeout to prevent runaway queries from consuming resources",
      priority: "low",
      expectedRecovery: "Long-term"
    }
  ],
  evidence: {
    logs: [
      "[2026-05-22 10:42:13] INFO  - Deployment v2.4.3 initiated",
      "[2026-05-22 10:43:28] WARN  - CPU usage rising: 68%",
      "[2026-05-22 10:45:42] ERROR - Database connection pool exhausted",
      "[2026-05-22 10:47:15] ERROR - Query execution timeout: SELECT * FROM users...",
      "[2026-05-22 10:48:33] CRITICAL - CPU usage critical: 142%",
      "[2026-05-22 10:52:19] WARN  - Multiple instance health checks failing"
    ],
    dbQueriesPerSec: 15430,
    avgResponseTime: 4200,
    errorRate: 14.5
  }
};

export const generateMockTelemetry = () => {
  return Array.from({ length: 24 }, (_, i) => ({
    timestamp: format(new Date(Date.now() - (23 - i) * 3600000), 'HH:mm'),
    aws: 40 + Math.sin(i * 0.4) * 20 + Math.random() * 10,
    gcp: 35 + Math.sin(i * 0.3 + 1) * 15 + Math.random() * 8,
    azure: 30 + Math.sin(i * 0.5 + 2) * 12 + Math.random() * 6,
  }));
};
