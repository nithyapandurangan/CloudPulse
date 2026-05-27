import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { 
  useGetDashboardSummary, 
  useGetTelemetry,
  useListAnomalies,
  useListCostOpportunities,
  useGetCarbonSummary
} from "@workspace/api-client-react";
import {
  MOCK_DASHBOARD_SUMMARY,
  MOCK_ANOMALIES,
  MOCK_COST_OPPORTUNITIES,
  MOCK_CARBON_SUMMARY,
  generateMockTelemetry
} from "@/lib/mockData";
import {
  Clock,
  AlertTriangle,
  DollarSign,
  Leaf,
  ChevronRight,
  X
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { useState, useMemo } from "react";
import { Link } from "wouter";

export default function Overview() {
  const [timeRange, setTimeRange] = useState<"24h" | "7d" | "30d" | "custom">("24h");
  
  const { data: summaryData, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const summary = summaryData ?? MOCK_DASHBOARD_SUMMARY;

  const { data: telemetryData } = useGetTelemetry({ range: timeRange as any });
  const telemetry = telemetryData?.points ?? generateMockTelemetry();

  const { data: anomaliesData } = useListAnomalies();
  const anomalies = anomaliesData ?? MOCK_ANOMALIES;

  const { data: costsData } = useListCostOpportunities();
  const costs = costsData ?? MOCK_COST_OPPORTUNITIES;

  const { data: carbonData } = useGetCarbonSummary();
  const carbon = carbonData ?? MOCK_CARBON_SUMMARY;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Operational Intelligence Dashboard</h1>
        <p className="text-slate-400 mt-1">Real-time insights across AWS, GCP, and Azure environments</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="MTTR"
          value={isLoadingSummary ? "..." : `${summary.mttr} mins`}
          change={`${summary.mttrChange! > 0 ? "↑" : "↓"} ${Math.abs(summary.mttrChange!)}% vs last week`}
          changeColor={summary.mttrChange! > 0 ? "text-red-400" : "text-green-400"}
          icon={<Clock className="w-5 h-5 text-teal-500" />}
        />
        <KpiCard
          title="Active Anomalies"
          value={isLoadingSummary ? "..." : summary.activeAnomalies.toString()}
          change={`↑ ${summary.anomaliesChange}% (${summary.anomaliesChange} new today)`}
          changeColor="text-green-400"
          icon={<AlertTriangle className="w-5 h-5 text-orange-500" />}
        />
        <KpiCard
          title="Monthly Cloud Spend"
          value={isLoadingSummary ? "..." : `$${(summary.monthlySpend / 1000).toFixed(1)}K`}
          change={`↑ ${summary.spendChange}% vs last month`}
          changeColor="text-red-400"
          icon={<DollarSign className="w-5 h-5 text-blue-500" />}
        />
        <KpiCard
          title="Carbon Footprint"
          value={isLoadingSummary ? "..." : `${summary.carbonFootprint} MT`}
          change={`↓ ${Math.abs(summary.carbonChange!)}% CO2e/month`}
          changeColor="text-green-400"
          icon={<Leaf className="w-5 h-5 text-green-500" />}
        />
      </div>

      {/* Unified Cross-Cloud Telemetry */}
      <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-slate-100">Unified Cross-Cloud Telemetry</h2>
            <span className="px-2.5 py-0.5 text-xs font-medium bg-teal-500/20 text-teal-400 rounded-full border border-teal-500/30">
              Anomaly Detection
            </span>
          </div>
          <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
            {["24h", "7d", "30d", "Custom"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range.toLowerCase() as any)}
                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                  timeRange === range.toLowerCase()
                    ? "bg-teal-600 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={telemetry} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis 
                dataKey="timestamp" 
                stroke="#64748b" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="#64748b" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                itemStyle={{ color: '#f1f5f9' }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Line type="monotone" dataKey="aws" name="AWS CloudWatch" stroke="#0D9488" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="gcp" name="GCP Monitoring" stroke="#06B6D4" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="azure" name="Azure Monitor" stroke="#3B82F6" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey={() => 80} stroke="#ef4444" strokeWidth={1} strokeDasharray="5 5" dot={false} activeDot={false} name="Threshold" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Real-Time Anomaly Feed & Cost Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Real-Time Anomaly Feed */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-lg font-semibold text-slate-100">Real-Time Anomaly Feed</h2>
            <span className="px-2.5 py-0.5 text-xs font-medium bg-teal-500/10 text-teal-400 rounded-full border border-teal-500/20 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></span>
              Live
            </span>
          </div>
          <div className="space-y-3 flex-1">
            {anomalies.map((anomaly) => (
              <div key={anomaly.id} className="bg-slate-900 border border-slate-700 rounded-lg p-4 relative overflow-hidden flex flex-col group hover:border-slate-600 transition-colors">
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                  anomaly.severity === 'critical' ? 'bg-red-500' :
                  anomaly.severity === 'warning' ? 'bg-orange-500' :
                  'bg-yellow-500'
                }`} />
                <div className="pl-3">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-medium text-slate-400">
                      {anomaly.cloud} • {anomaly.region}
                    </span>
                    <span className="text-xs font-bold text-teal-400 bg-teal-400/10 px-1.5 py-0.5 rounded">
                      {anomaly.confidence}%
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-200 mb-1">{anomaly.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-1 mb-4">{anomaly.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-2 mt-auto">
                    <Link href={`/rca/${anomaly.id}`} className="text-xs font-medium bg-teal-600 hover:bg-teal-500 text-white px-3 py-1.5 rounded flex items-center transition-colors">
                      Quick RCA <ChevronRight className="w-3 h-3 ml-1" />
                    </Link>
                    <button className="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-3 py-1.5 rounded transition-colors">
                      Full Analysis
                    </button>
                    <button className="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-3 py-1.5 rounded transition-colors">
                      Auto-remediate
                    </button>
                    <button className="text-xs font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 px-2 py-1.5 rounded transition-colors ml-auto flex items-center">
                      <X className="w-3 h-3 mr-1" /> Dismiss
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cost Optimization */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-slate-100">Cost Optimization</h2>
              <span className="px-2.5 py-0.5 text-xs font-medium bg-teal-500/10 text-teal-400 rounded-full border border-teal-500/20">
                AI Analysis
              </span>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500 mb-0.5">Potential savings</div>
              <div className="text-sm font-bold text-green-400">
                ${costs.reduce((sum, c) => sum + c.monthlySavings, 0).toLocaleString()}<span className="text-xs font-normal text-slate-500">/mo</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-3 flex-1">
            {costs.map((cost) => {
              const maxSavings = Math.max(...costs.map(c => c.monthlySavings));
              const pct = Math.round((cost.monthlySavings / maxSavings) * 100);
              return (
                <div key={cost.id} className="bg-slate-900 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          cost.cloud === 'AWS' ? 'bg-orange-500/10 text-orange-400' :
                          cost.cloud === 'GCP' ? 'bg-blue-500/10 text-blue-400' :
                          'bg-sky-500/10 text-sky-400'
                        }`}>{cost.cloud}</span>
                        <span className="text-[10px] text-slate-500">{cost.region}</span>
                      </div>
                      <h3 className="text-sm font-semibold text-slate-200 leading-tight">{cost.title}</h3>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="text-base font-bold text-green-400">${cost.monthlySavings.toLocaleString()}</div>
                      <div className="text-[10px] text-slate-500">per month</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 mb-3 leading-relaxed">{cost.description}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500/60 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <button className={`shrink-0 text-xs font-medium px-3 py-1 rounded transition-colors ${
                      cost.action === 'terminate'
                        ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20'
                        : 'bg-teal-500/10 text-teal-400 hover:bg-teal-500/20 border border-teal-500/20'
                    }`}>
                      {cost.action === 'terminate' ? 'Terminate' : 'Optimize'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </div>

      {/* Carbon Footprint */}
      <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-6">Carbon Footprint & Sustainability</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'AWS', value: carbon.byProvider.aws, color: '#0D9488' },
                    { name: 'GCP', value: carbon.byProvider.gcp, color: '#06B6D4' },
                    { name: 'Azure', value: carbon.byProvider.azure, color: '#3B82F6' },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {
                    [
                      { name: 'AWS', value: carbon.byProvider.aws, color: '#0D9488' },
                      { name: 'GCP', value: carbon.byProvider.gcp, color: '#06B6D4' },
                      { name: 'Azure', value: carbon.byProvider.azure, color: '#3B82F6' },
                    ].map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))
                  }
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-slate-100">{carbon.totalMt}</span>
              <span className="text-xs text-slate-400">MT CO2e/mo</span>
            </div>
          </div>
          
          <div className="space-y-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-2">Regional Efficiency</h3>
            {carbon.regions.slice(0, 3).map((region) => {
              const getLabel = (pct: number) => pct > 80 ? "Excellent" : pct > 50 ? "Good" : "";
              const label = getLabel(region.renewablePercent);
              return (
                <div key={region.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300 font-medium">{region.name} ({region.cloud})</span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">{region.renewablePercent}% renewable</span>
                      {label && (
                        <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                          label === "Excellent" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"
                        }`}>
                          {label}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        label === "Excellent" ? "bg-green-500" : 
                        label === "Good" ? "bg-blue-500" : "bg-slate-500"
                      }`}
                      style={{ width: `${region.renewablePercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </motion.div>
  );
}

function KpiCard({ title, value, change, changeColor, icon }: { title: string, value: string, change: string, changeColor: string, icon: React.ReactNode }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
        <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center border border-slate-700">
          {icon}
        </div>
      </div>
      <div className="text-2xl font-bold text-slate-100 mb-1">{value}</div>
      <div className={`text-xs font-medium ${changeColor}`}>{change}</div>
    </div>
  );
}
