import { motion } from "framer-motion";
import { useGetTelemetry } from "@workspace/api-client-react";
import { generateMockTelemetry } from "@/lib/mockData";
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

export default function Telemetry() {
  const [timeRange, setTimeRange] = useState<"24h" | "7d" | "30d" | "custom">("24h");
  const { data: telemetryData } = useGetTelemetry({ range: timeRange as any });
  const telemetry = telemetryData?.points ?? generateMockTelemetry();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Cross-Cloud Telemetry</h1>
        <p className="text-slate-400 mt-1">Unified monitoring across all cloud providers</p>
      </div>

      <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-slate-100">CPU Utilization</h2>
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
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={telemetry} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="timestamp" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                itemStyle={{ color: '#f1f5f9' }}
                labelStyle={{ color: '#94a3b8' }}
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ProviderStatusCard
          provider="AWS"
          icon={<span className="text-sm font-bold text-orange-400">AWS</span>}
          cpu="42%"
          latency="142ms"
          uptime="99.99%"
        />
        <ProviderStatusCard
          provider="GCP"
          icon={<span className="text-sm font-bold text-blue-400">GCP</span>}
          cpu="38%"
          latency="118ms"
          uptime="99.98%"
        />
        <ProviderStatusCard
          provider="Azure"
          icon={<span className="text-sm font-bold text-blue-500">AZ</span>}
          cpu="35%"
          latency="156ms"
          uptime="99.97%"
        />
      </div>
    </motion.div>
  );
}

function ProviderStatusCard({ provider, icon, cpu, latency, uptime }: { provider: string, icon: React.ReactNode, cpu: string, latency: string, uptime: string }) {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col items-center text-center">
      <div className="mb-4 bg-slate-900 p-3 rounded-2xl border border-slate-700">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-100 mb-1">{provider}</h3>
      <div className="flex items-center gap-1.5 mb-6 text-sm font-medium text-green-400">
        <span className="w-2 h-2 rounded-full bg-green-500" /> Healthy
      </div>
      <div className="w-full grid grid-cols-3 gap-2 border-t border-slate-700 pt-4">
        <div>
          <div className="text-xs text-slate-400 mb-1">CPU</div>
          <div className="text-sm font-semibold text-slate-200">{cpu}</div>
        </div>
        <div className="border-l border-slate-700 pl-2">
          <div className="text-xs text-slate-400 mb-1">Response</div>
          <div className="text-sm font-semibold text-slate-200">{latency}</div>
        </div>
        <div className="border-l border-slate-700 pl-2">
          <div className="text-xs text-slate-400 mb-1">Uptime</div>
          <div className="text-sm font-semibold text-slate-200">{uptime}</div>
        </div>
      </div>
    </div>
  );
}
