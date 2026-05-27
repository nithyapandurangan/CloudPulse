import { motion } from "framer-motion";
import { 
  useGetCarbonSummary, 
  useListCarbonRecommendations, 
  useApproveCarbonRecommendation 
} from "@workspace/api-client-react";
import { MOCK_CARBON_SUMMARY, MOCK_CARBON_RECOMMENDATIONS } from "@/lib/mockData";
import { Leaf, TrendingDown, Zap, MapPin, ArrowRight } from "lucide-react";
import {
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, BarChart, Bar, LabelList
} from "recharts";
import { useToast } from "@/hooks/use-toast";

export default function CarbonIntelligence() {
  const { data: carbonData } = useGetCarbonSummary();
  const carbon = carbonData ?? MOCK_CARBON_SUMMARY;
  
  const { data: recData } = useListCarbonRecommendations();
  const recommendations = recData ?? MOCK_CARBON_RECOMMENDATIONS;
  
  const approveMutation = useApproveCarbonRecommendation();
  const { toast } = useToast();

  const handleApprove = (id: string) => {
    approveMutation.mutate({ id }, {
      onSuccess: () => {
        toast({ title: "Recommendation Approved", description: "The carbon optimization has been queued for execution." });
      }
    });
  };

  const getIntensityColor = (intensity: number) => {
    if (intensity < 50) return '#22c55e'; // green
    if (intensity < 150) return '#eab308'; // yellow
    if (intensity < 250) return '#f97316'; // orange
    return '#ef4444'; // red
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Carbon Intelligence</h1>
          <p className="text-slate-400 mt-1">Real-time carbon footprint analysis and optimization recommendations</p>
        </div>
        <span className="px-3 py-1 text-xs font-medium text-teal-400 border border-teal-500/30 rounded-full flex items-center gap-1.5">
          <Zap className="w-3 h-3" /> Powered by Electricity Maps API
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <Leaf className="w-5 h-5 text-green-500" />
            <h3 className="text-sm font-medium text-slate-400">Total Footprint</h3>
          </div>
          <div className="text-2xl font-bold text-slate-100">{carbon.totalMt} MT</div>
          <div className="text-xs text-slate-500 mt-1">CO2e/month</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <TrendingDown className="w-5 h-5 text-teal-500" />
            <h3 className="text-sm font-medium text-slate-400">Monthly Reduction</h3>
          </div>
          <div className="text-2xl font-bold text-slate-100">{carbon.monthlyReduction}%</div>
          <div className="text-xs text-green-400 mt-1 font-medium">vs last month</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            <h3 className="text-sm font-medium text-slate-400">Avg Intensity</h3>
          </div>
          <div className="text-2xl font-bold text-slate-100">{carbon.avgIntensity} g</div>
          <div className="text-xs text-slate-500 mt-1">CO2eq/kWh</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <MapPin className="w-5 h-5 text-blue-500" />
            <h3 className="text-sm font-medium text-slate-400">Cleanest Region</h3>
          </div>
          <div className="text-2xl font-bold text-slate-100">{carbon.cleanestRegion}</div>
          <div className="text-xs text-green-400 mt-1 font-medium">{carbon.cleanestRegionIntensity} gCO2eq/kWh</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col items-center justify-center">
          <h2 className="text-base font-semibold text-slate-100 mb-6 self-start w-full">Footprint by Provider</h2>
          <div className="h-[200px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'AWS', value: carbon.byProvider.aws, color: '#0D9488' },
                    { name: 'GCP', value: carbon.byProvider.gcp, color: '#06B6D4' },
                    { name: 'Azure', value: carbon.byProvider.azure, color: '#3B82F6' },
                  ]}
                  cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={2} dataKey="value" stroke="none"
                >
                  {[
                    { name: 'AWS', value: carbon.byProvider.aws, color: '#0D9488' },
                    { name: 'GCP', value: carbon.byProvider.gcp, color: '#06B6D4' },
                    { name: 'Azure', value: carbon.byProvider.azure, color: '#3B82F6' },
                  ].map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-[-20px]">
              <span className="text-xl font-bold text-slate-100">{carbon.totalMt}</span>
              <span className="text-[10px] text-slate-400">MT CO2e</span>
            </div>
          </div>
        </section>

        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-base font-semibold text-slate-100">Carbon Trend (Last 4 Months)</h2>
              <p className="text-xs text-green-400 font-medium">{carbon.monthlyReduction}% reduction</p>
            </div>
          </div>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={carbon.trend} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="total" name="Total" stroke="#94a3b8" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="aws" name="AWS" stroke="#0D9488" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="gcp" name="GCP" stroke="#06B6D4" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="azure" name="Azure" stroke="#3B82F6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-slate-100">Regional Carbon Intensity</h2>
            <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs font-bold rounded flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Live Data
            </span>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={carbon.regions} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                  formatter={(value: number) => [`${value} gCO2eq/kWh`, 'Intensity']}
                />
                <Bar dataKey="intensity" radius={[0, 4, 4, 0]} barSize={20}>
                  {carbon.regions.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getIntensityColor(entry.intensity)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-slate-100">Carbon-Aware Recommendations</h2>
            <span className="px-2.5 py-0.5 text-xs font-medium bg-teal-500/10 text-teal-400 rounded-full border border-teal-500/20">
              Ollama AI
            </span>
          </div>
          
          <div className="space-y-4 flex-1">
            {recommendations.map((rec, i) => (
              <div key={rec.id} className="bg-slate-900 border border-slate-700 rounded-lg p-4 relative overflow-hidden">
                {i === 0 && <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500" />}
                
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-sm font-semibold text-slate-200 pr-8">{rec.title}</h3>
                  {rec.status === 'approved' && (
                    <span className="px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded text-[10px] font-bold uppercase tracking-wider">
                      Approved
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1 bg-slate-800 border border-slate-700 rounded p-2 text-center">
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Current</div>
                    <div className="text-xs font-medium text-slate-300 truncate">{rec.currentInstance || rec.currentRegion}</div>
                    <div className="text-xs font-bold text-red-400 mt-0.5">{rec.currentIntensity} gCO2eq</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 shrink-0" />
                  <div className="flex-1 bg-teal-900/20 border border-teal-500/30 rounded p-2 text-center">
                    <div className="text-[10px] text-teal-400 uppercase tracking-wider mb-1">Recommended</div>
                    <div className="text-xs font-medium text-slate-200 truncate">{rec.recommendedInstance || rec.recommendedRegion}</div>
                    <div className="text-xs font-bold text-green-400 mt-0.5">{rec.recommendedIntensity} gCO2eq</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
                  <div className="flex gap-2">
                    {rec.status === 'pending' && (
                      <button 
                        onClick={() => handleApprove(rec.id)}
                        className="text-xs font-medium bg-teal-600 hover:bg-teal-500 text-white px-3 py-1.5 rounded transition-colors"
                      >
                        Approve Migration
                      </button>
                    )}
                    <button className="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-3 py-1.5 rounded transition-colors">
                      View Terraform
                    </button>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <span className="text-green-400">{rec.carbonReduction}% less CO2e</span>
                    <span className={rec.costImpact > 0 ? "text-red-400" : "text-green-400"}>
                      {rec.costImpact > 0 ? `+$${rec.costImpact}/mo` : `$${Math.abs(rec.costImpact)}/mo`}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 flex gap-4 items-start">
        <div className="w-10 h-10 rounded-lg bg-teal-500/10 flex items-center justify-center shrink-0 border border-teal-500/20">
          <span className="text-xl">📊</span>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-200 mb-1">Case Study: Workload Migration</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Migrating batch workloads from AWS us-east-1 (287 gCO2eq/kWh) to GCP europe-west1 (45 gCO2eq/kWh) achieved an 84% carbon reduction while saving $1,240/month. The system learned that engineers prefer n2-standard instances over e2-standard for I/O-intensive workloads.
          </p>
        </div>
      </div>

    </motion.div>
  );
}
