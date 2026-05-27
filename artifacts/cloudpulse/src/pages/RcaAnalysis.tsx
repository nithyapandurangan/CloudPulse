import { motion } from "framer-motion";
import { useGetRca } from "@workspace/api-client-react";
import { MOCK_RCA } from "@/lib/mockData";
import { useParams, Link } from "wouter";
import { 
  ArrowLeft, AlertCircle, TrendingUp, Clock, Server, 
  CheckCircle2, ChevronRight
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import { useState } from "react";

export default function RcaAnalysis() {
  const params = useParams<{ anomalyId: string }>();
  const { data: rcaData } = useGetRca(params.anomalyId || "anomaly-1", { query: { enabled: !!params.anomalyId, queryKey: ['rca', params.anomalyId] } });
  const rca = rcaData ?? MOCK_RCA;
  
  const [activeTab, setActiveTab] = useState("logs");

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <Link href="/anomalies" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-teal-400 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Anomalies
        </Link>
        <h1 className="text-2xl font-bold text-slate-100">Root Cause Analysis</h1>
        <p className="text-slate-400 mt-1">Unusual CPU Spike Detected — AWS us-east-1</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-400">Severity</div>
            <div className="text-sm font-bold text-slate-200 capitalize">{rca.severity}</div>
          </div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-teal-500" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-400">Confidence</div>
            <div className="text-sm font-bold text-slate-200">{rca.confidence}%</div>
          </div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-700/50 border border-slate-600 flex items-center justify-center">
            <Clock className="w-5 h-5 text-slate-300" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-400">Duration</div>
            <div className="text-sm font-bold text-slate-200">{rca.duration}</div>
          </div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-700/50 border border-slate-600 flex items-center justify-center">
            <Server className="w-5 h-5 text-slate-300" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-400">Affected</div>
            <div className="text-sm font-bold text-slate-200">{rca.affectedCount} Instances</div>
          </div>
        </div>
      </div>

      <section className="bg-slate-800 border border-slate-700 border-l-4 border-l-green-500 rounded-xl p-6 relative">
        <div className="absolute top-6 right-6">
          <span className="px-2.5 py-0.5 text-xs font-medium bg-teal-500/10 text-teal-400 rounded-full border border-teal-500/20">
            Ollama LLaMA 3.2
          </span>
        </div>
        <h2 className="text-lg font-semibold text-slate-100 mb-4">AI-Powered Root Cause Analysis</h2>
        
        <div className="mb-6">
          <h3 className="text-sm font-bold text-slate-200 mb-2">Primary Root Cause Identified</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{rca.primaryCause}</p>
        </div>

        <div>
          <h3 className="text-sm font-bold text-slate-200 mb-3">Contributing Factors</h3>
          <ul className="space-y-3">
            {rca.contributingFactors.map((factor, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-sm text-slate-200">{factor.title}</span>
                  <span className="text-slate-400 text-sm ml-2">— {factor.description}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col">
          <h2 className="text-lg font-semibold text-slate-100 mb-6">Impact Timeline</h2>
          <div className="h-[220px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={rca.timeline} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="timestamp" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[0, 160]} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                <Line type="monotone" dataKey="value" stroke="#0D9488" strokeWidth={2} dot={{ r: 3, fill: '#0D9488' }} />
                <Line type="monotone" dataKey={() => 80} stroke="#ef4444" strokeWidth={1} strokeDasharray="5 5" dot={false} activeDot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <h2 className="text-lg font-semibold text-slate-100 mb-6">Recommended Remediation Actions</h2>
          <div className="space-y-4">
            {rca.remediations.map((rem, i) => (
              <div key={i} className="bg-slate-900 border border-slate-700 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded tracking-wider ${
                    rem.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                    rem.priority === 'medium' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {rem.priority} Priority
                  </span>
                  <span className="text-xs text-slate-500 font-medium">Expected Recovery: {rem.expectedRecovery}</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-200 mb-1">{rem.title}</h3>
                <p className="text-xs text-slate-400 mb-3">{rem.description}</p>
                <div className="flex gap-2">
                  {rem.priority === 'high' && (
                    <button className="text-xs font-medium bg-teal-600 hover:bg-teal-500 text-white px-3 py-1.5 rounded transition-colors">
                      Execute
                    </button>
                  )}
                  <button className="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 px-3 py-1.5 rounded transition-colors">
                    {rem.priority === 'high' ? 'View Terraform Plan' : 'Review Configuration'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-4">Evidence & Supporting Data</h2>
        
        <div className="flex gap-2 border-b border-slate-700 mb-4">
          {["logs", "db", "response", "errors"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-teal-500 text-teal-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab === "logs" ? "CloudWatch Logs" :
               tab === "db" ? "DB Queries/sec" :
               tab === "response" ? "Avg Response Time" : "Error Rate"}
            </button>
          ))}
        </div>

        {activeTab === "logs" ? (
          <div className="bg-slate-950 rounded-lg p-4 font-mono text-xs overflow-x-auto text-slate-300 space-y-1">
            {rca.evidence.logs.map((log, i) => {
              const isError = log.includes("ERROR") || log.includes("CRITICAL");
              const isWarn = log.includes("WARN");
              return (
                <div key={i} className={isError ? "text-red-400" : isWarn ? "text-yellow-400" : ""}>
                  {log}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="h-[200px] w-full flex items-center justify-center bg-slate-900 rounded-lg border border-slate-800 text-slate-500 text-sm">
            Chart visualization for {activeTab} data...
          </div>
        )}
      </section>
    </motion.div>
  );
}
