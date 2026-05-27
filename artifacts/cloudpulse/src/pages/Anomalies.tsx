import { motion } from "framer-motion";
import { useListAnomalies, useDismissAnomaly } from "@workspace/api-client-react";
import { MOCK_ANOMALIES } from "@/lib/mockData";
import { useState } from "react";
import { ChevronRight, X, AlertTriangle } from "lucide-react";
import { Link } from "wouter";

type SeverityFilter = "all" | "critical" | "warning" | "medium" | "low";

export default function Anomalies() {
  const [filter, setFilter] = useState<SeverityFilter>("all");
  const { data: anomaliesData } = useListAnomalies();
  const anomalies = anomaliesData ?? MOCK_ANOMALIES;
  const dismissAnomaly = useDismissAnomaly();

  const filteredAnomalies = anomalies.filter((a) => {
    if (filter === "all") return true;
    return a.severity === filter;
  });

  const getCount = (sev: SeverityFilter) => {
    if (sev === "all") return anomalies.length;
    return anomalies.filter((a) => a.severity === sev).length;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Anomaly Detection</h1>
        <p className="text-slate-400 mt-1">AI-powered anomaly detection with confidence scoring</p>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap gap-2">
        {(["all", "critical", "warning", "medium", "low"] as SeverityFilter[]).map((sev) => {
          const isSelected = filter === sev;
          const count = getCount(sev);
          return (
            <button
              key={sev}
              onClick={() => setFilter(sev)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isSelected
                  ? "bg-slate-700 text-slate-100 border border-slate-500"
                  : "bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700/50 hover:text-slate-200"
              }`}
            >
              <span className="capitalize">{sev}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                isSelected ? "bg-slate-900 text-slate-300" : "bg-slate-900/50"
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {filteredAnomalies.map((anomaly) => (
          <div key={anomaly.id} className="bg-slate-800 border border-slate-700 rounded-xl p-5 relative overflow-hidden flex flex-col md:flex-row md:items-center gap-4 hover:border-slate-600 transition-colors">
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
              anomaly.severity === 'critical' ? 'bg-red-500' :
              anomaly.severity === 'warning' ? 'bg-orange-500' :
              anomaly.severity === 'medium' ? 'bg-yellow-500' :
              'bg-blue-500'
            }`} />
            
            <div className="pl-3 flex-1">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-900 px-2 py-1 rounded">
                    {anomaly.cloud} • {anomaly.region}
                  </span>
                  <span className="text-xs font-bold text-teal-400 bg-teal-400/10 border border-teal-400/20 px-2 py-1 rounded flex items-center">
                    {anomaly.confidence}% Confidence
                  </span>
                </div>
                <span className="text-xs text-slate-500">
                  {new Date(anomaly.detectedAt || Date.now()).toLocaleTimeString()}
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-200 mb-1">{anomaly.title}</h3>
              <p className="text-sm text-slate-400">{anomaly.description}</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-2 pl-3 md:pl-0 mt-2 md:mt-0">
              <Link href={`/rca/${anomaly.id}`} className="text-sm font-medium bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded-lg flex items-center transition-colors">
                Quick RCA <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
              <button className="text-sm font-medium bg-slate-700 hover:bg-slate-600 text-slate-200 border border-slate-600 px-4 py-2 rounded-lg transition-colors">
                Full Analysis
              </button>
              <button className="text-sm font-medium bg-slate-700 hover:bg-slate-600 text-slate-200 border border-slate-600 px-4 py-2 rounded-lg transition-colors">
                Auto-remediate
              </button>
              <button 
                onClick={() => dismissAnomaly.mutate({ id: anomaly.id })}
                className="text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 px-3 py-2 rounded-lg transition-colors flex items-center"
              >
                <X className="w-4 h-4 mr-1" /> Dismiss
              </button>
            </div>
          </div>
        ))}

        {filteredAnomalies.length === 0 && (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-12 text-center flex flex-col items-center">
            <AlertTriangle className="w-12 h-12 text-slate-600 mb-4" />
            <h3 className="text-lg font-medium text-slate-300 mb-1">No anomalies found</h3>
            <p className="text-slate-500 text-sm">Everything is running smoothly for this severity level.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
