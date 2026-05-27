import { motion } from "framer-motion";
import { useListRemediations, useApproveRemediation, useRejectRemediation } from "@workspace/api-client-react";
import { MOCK_REMEDIATIONS } from "@/lib/mockData";
import { useState } from "react";
import { CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Tab = "pending" | "in_review" | "approved" | "executed";

export default function Remediation() {
  const [activeTab, setActiveTab] = useState<Tab>("pending");
  const { data: remediationsData } = useListRemediations({ status: activeTab as any });
  const remediations = remediationsData ?? MOCK_REMEDIATIONS.filter(r => r.status === activeTab);
  
  const approveMut = useApproveRemediation();
  const { toast } = useToast();

  const handleApprove = (id: string) => {
    approveMut.mutate({ id }, {
      onSuccess: () => {
        toast({ title: "Remediation Approved", description: "The workflow has been moved to Approved status." });
      }
    });
  };

  const tabs: { id: Tab, label: string, count: number }[] = [
    { id: "pending", label: "Pending", count: 1 },
    { id: "in_review", label: "In Review", count: 1 },
    { id: "approved", label: "Approved", count: 1 },
    { id: "executed", label: "Executed", count: 0 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Remediation Workflows</h1>
        <p className="text-slate-400 mt-1">Review and approve AI-generated infrastructure changes</p>
      </div>

      <div className="flex border-b border-slate-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === tab.id
                ? "border-teal-500 text-teal-400"
                : "border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-600"
            }`}
          >
            {tab.label}
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              activeTab === tab.id ? "bg-teal-500/20 text-teal-400" : "bg-slate-800 text-slate-400"
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {remediations.map((rem) => (
          <div key={rem.id} className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-slate-700 flex flex-wrap gap-3 items-center justify-between bg-slate-800/50">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded bg-orange-500/20 text-orange-400">
                  {rem.type}
                </span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-900 px-2 py-1 rounded border border-slate-700">
                  {rem.cloud}
                </span>
                <span className="text-slate-300 font-mono text-sm">{rem.id}</span>
              </div>
              <span className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded border ${
                rem.riskLevel === 'low' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                rem.riskLevel === 'medium' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                'bg-red-500/10 text-red-400 border-red-500/20'
              }`}>
                {rem.riskLevel} RISK
              </span>
            </div>

            <div className="p-6">
              <h2 className="text-lg font-semibold text-slate-100 mb-4">{rem.title}</h2>
              
              <div className="bg-slate-950 rounded-lg p-4 font-mono text-sm overflow-x-auto border border-slate-800 mb-6">
                <pre className="text-slate-300">
                  {rem.terraform}
                </pre>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex gap-6">
                  <div>
                    <div className="text-xs text-slate-500 font-medium mb-1 uppercase tracking-wider">AI Confidence</div>
                    <div className="text-lg font-bold text-teal-400">{rem.confidence}%</div>
                  </div>
                  <div className="w-px h-10 bg-slate-700" />
                  <div>
                    <div className="text-xs text-slate-500 font-medium mb-1 uppercase tracking-wider">Monthly Savings</div>
                    <div className="text-lg font-bold text-green-400">${rem.monthlySavings.toLocaleString()}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 transition-colors">
                    Details
                  </button>
                  {activeTab === 'pending' && (
                    <>
                      <button className="flex-1 sm:flex-none text-sm font-medium bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-4 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                        <XCircle className="w-4 h-4" /> Reject
                      </button>
                      <button 
                        onClick={() => handleApprove(rem.id)}
                        className="flex-1 sm:flex-none text-sm font-medium bg-teal-600 hover:bg-teal-500 text-white px-6 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" /> Approve
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {remediations.length === 0 && (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-12 text-center">
            <h3 className="text-lg font-medium text-slate-300 mb-1">No remediations found</h3>
            <p className="text-slate-500 text-sm">There are no items in the {activeTab.replace('_', ' ')} state.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
