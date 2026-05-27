import { motion } from "framer-motion";
import { useState } from "react";
import { useSendChatMessage } from "@workspace/api-client-react";
import { 
  Send, Lock, ChevronRight, CheckCircle2 
} from "lucide-react";

export default function AskCloudPulse() {
  const [input, setInput] = useState("");
  const sendMessage = useSendChatMessage();

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage.mutate({ data: { message: input } });
    setInput("");
  };

  const queries = [
    "Why is CPU spiking in us-east-1?",
    "Show me cost anomalies this week",
    "What caused the outage on May 22?",
    "Which regions have lowest carbon intensity?",
    "Recommend carbon optimizations for AWS"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Ask CloudPulse</h1>
        <p className="text-slate-400 mt-1">Natural language operational intelligence powered by Ollama</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-3 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col h-[600px]">
          <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
            <div>
              <h2 className="font-semibold text-slate-100">Operational Assistant</h2>
              <p className="text-xs text-slate-400">Ask questions about incidents, costs, carbon, or infrastructure</p>
            </div>
            <span className="px-2.5 py-0.5 text-xs font-medium bg-teal-500/10 text-teal-400 rounded-full border border-teal-500/20">
              Ollama Gemma4
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900">
            <div className="flex justify-end">
              <div className="bg-teal-600 text-white rounded-l-xl rounded-tr-xl p-3 max-w-[80%] text-sm shadow-md">
                <p>Why is APIM failing?</p>
                <div className="text-[10px] text-teal-200 mt-1 text-right">10:42 AM</div>
              </div>
            </div>

            <div className="flex justify-start">
              <div className="bg-slate-800 border border-slate-700 text-slate-200 rounded-r-xl rounded-tl-xl p-4 max-w-[90%] text-sm shadow-md space-y-3">
                <p>I've analyzed logs across AWS, GCP, and Azure. Here's what I found:</p>
                
                <div>
                  <strong className="text-slate-100 block mb-1">Root Cause:</strong>
                  GCP Cloud Run container OOM (Out of Memory)
                </div>

                <div>
                  <strong className="text-slate-100 block mb-1">Timeline:</strong>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-300">
                    <li>10:35 AM — GCP Cloud Run memory reached 512MB limit</li>
                    <li>10:36 AM — Container crashed, triggered restart</li>
                    <li>10:37 AM — AWS Lambda retry storm began</li>
                    <li>10:42 AM — Azure APIM timeout during dependency restart</li>
                  </ol>
                </div>

                <div>
                  <strong className="text-slate-100 block mb-1">Recommendation:</strong>
                  <span className="text-teal-400 font-medium">Increase Cloud Run memory allocation from 512MB → 2GB</span>
                </div>

                <div className="bg-slate-950 rounded-lg p-3 font-mono text-xs overflow-x-auto border border-slate-700">
                  <div className="text-slate-500 mb-1">Terraform Preview:</div>
                  <pre className="text-slate-300">
{`resource "google_cloud_run_service" "apim" {
  template {
    spec {
      containers {
        resources {
          limits = {
            memory = "2Gi"  # was: "512Mi"
          }
        }
      }
    }
  }
}`}
                  </pre>
                </div>
                
                <p className="pt-2 font-medium">Would you like me to create a remediation PR?</p>
              </div>
            </div>

            {sendMessage.isPending && (
              <div className="flex justify-start">
                <div className="bg-slate-800 border border-slate-700 text-slate-400 rounded-r-xl rounded-tl-xl p-4 text-sm flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-pulse" />
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-pulse delay-75" />
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-pulse delay-150" />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-700 bg-slate-800">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about incidents, costs, carbon, or infrastructure..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 pl-4 pr-12 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || sendMessage.isPending}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-md text-slate-400 hover:text-teal-400 hover:bg-slate-800 disabled:opacity-50 disabled:hover:text-slate-400 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-slate-800 rounded-xl border border-slate-700 p-5">
            <h3 className="font-semibold text-slate-100 mb-1">Example Queries</h3>
            <p className="text-xs text-slate-400 mb-4">Try these common questions</p>
            <div className="space-y-2">
              {queries.map((q, i) => (
                <button
                  key={i}
                  onClick={() => setInput(q)}
                  className="w-full flex items-center justify-between text-left px-3 py-2.5 rounded-lg text-sm bg-slate-900 border border-slate-700 hover:border-slate-500 hover:bg-slate-800 transition-all text-slate-300 group"
                >
                  <span className="truncate">{q}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-teal-400 transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </section>

          <section className="bg-slate-800 rounded-xl border border-slate-700 p-5">
            <h3 className="font-semibold text-slate-100 mb-4">Capabilities</h3>
            <ul className="space-y-3">
              {[
                "Cross-cloud incident correlation",
                "Cost and carbon analysis",
                "Log exploration and search",
                "Terraform generation",
                "Operational recommendations"
              ].map((cap, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                  {cap}
                </li>
              ))}
            </ul>
          </section>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex gap-3 items-start">
            <Lock className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-300 block mb-0.5">Privacy Assured</strong>
              All queries processed locally via Ollama. No data is sent to external APIs or third-party models.
            </div>
          </div>

          <section>
            <h3 className="font-semibold text-slate-100 mb-3 text-sm">Performance Metrics</h3>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-slate-100">3-8s</div>
                <div className="text-[10px] text-slate-400 mt-1 uppercase tracking-wide">Query Latency</div>
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-teal-400">100%</div>
                <div className="text-[10px] text-slate-400 mt-1 uppercase tracking-wide">Local Processing</div>
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-blue-400">3</div>
                <div className="text-[10px] text-slate-400 mt-1 uppercase tracking-wide">Clouds Unified</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
