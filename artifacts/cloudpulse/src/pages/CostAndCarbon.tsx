import { motion } from "framer-motion";
import { useListCostOpportunities } from "@workspace/api-client-react";
import { MOCK_COST_OPPORTUNITIES } from "@/lib/mockData";
import { DollarSign, Search } from "lucide-react";

export default function CostAndCarbon() {
  const { data: costsData } = useListCostOpportunities();
  const costs = costsData ?? MOCK_COST_OPPORTUNITIES;

  const totalSavings = costs.reduce((sum, cost) => sum + cost.monthlySavings, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Cost Optimization</h1>
        <p className="text-slate-400 mt-1">Identify and act on cost-saving opportunities</p>
      </div>

      <div className="bg-teal-900/30 border border-teal-500/30 rounded-xl p-6 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-medium text-teal-400 mb-1">Total Potential Savings</h2>
          <p className="text-sm text-teal-500/80">If all recommended actions are executed</p>
        </div>
        <div className="text-3xl font-bold text-teal-400">
          ${totalSavings.toLocaleString()}/month
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-slate-100">Actionable Opportunities</h2>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search opportunities..." 
              className="bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div className="space-y-4">
          {costs.map((cost) => (
            <div key={cost.id} className="bg-slate-900 border border-slate-700 rounded-xl p-5 flex flex-col md:flex-row md:items-center gap-4 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                <DollarSign className={`w-6 h-6 ${cost.action === 'terminate' ? 'text-red-400' : 'text-blue-400'}`} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-800 px-2 py-0.5 rounded">
                    {cost.cloud} • {cost.region}
                  </span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    cost.action === 'terminate' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'
                  }`}>
                    Action: {cost.action}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-200 mb-1">{cost.title}</h3>
                <p className="text-sm text-slate-400">{cost.description}</p>
              </div>

              <div className="flex flex-col md:items-end gap-3 mt-2 md:mt-0 border-t md:border-t-0 md:border-l border-slate-800 pt-3 md:pt-0 md:pl-6">
                <div className="text-2xl font-bold text-green-400">
                  +${cost.monthlySavings}
                </div>
                <button className={`text-sm font-medium px-6 py-2 rounded-lg transition-colors w-full md:w-auto ${
                  cost.action === 'terminate' 
                    ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20' 
                    : 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20'
                }`}>
                  {cost.action === 'terminate' ? 'Execute Termination' : 'Apply Optimization'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
