import { motion } from "framer-motion";
import { useListAuditLogs } from "@workspace/api-client-react";
import { MOCK_AUDIT_LOGS } from "@/lib/mockData";
import { Search, Download, ChevronDown } from "lucide-react";

export default function AuditLog() {
  const { data: logsData } = useListAuditLogs();
  const logs = logsData ?? MOCK_AUDIT_LOGS;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Audit & Governance Log</h1>
          <p className="text-slate-400 mt-1">Complete audit trail of all system actions and decisions</p>
        </div>
        <button className="flex items-center gap-2 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 px-4 py-2.5 rounded-lg transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-700 bg-slate-800/80">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search audit logs..." 
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900/50 border-b border-slate-700 text-slate-400">
              <tr>
                <th className="px-6 py-4 font-medium font-mono text-xs">Timestamp</th>
                <th className="px-6 py-4 font-medium">Action Type</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">User/System</th>
                <th className="px-6 py-4 font-medium">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-700/20 transition-colors cursor-pointer group">
                  <td className="px-6 py-4 whitespace-nowrap text-slate-400 font-mono text-xs">
                    {log.timestamp}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-200">
                    {log.actionType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold tracking-wide ${
                      log.status === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                      log.status === 'pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {log.status === 'success' ? '✅ SUCCESS' : 
                       log.status === 'pending' ? '⏳ PENDING' : '❌ FAILED'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-400">
                    {log.actor}
                  </td>
                  <td className="px-6 py-4 text-slate-300 max-w-xs truncate relative pr-8">
                    {log.details}
                    <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-slate-700 bg-slate-800/80 flex justify-between items-center text-sm text-slate-400">
          <div>Showing 1 to {logs.length} of {logs.length} entries</div>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-slate-500 cursor-not-allowed">Previous</button>
            <button className="px-3 py-1 bg-slate-900 border border-slate-700 rounded hover:bg-slate-700 hover:text-slate-200 transition-colors">Next</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
