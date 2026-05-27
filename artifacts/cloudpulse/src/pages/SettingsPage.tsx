import { motion } from "framer-motion";
import { Lock, Key, Cloud } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

export default function SettingsPage() {
  const [autoRemediate, setAutoRemediate] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [confidence, setConfidence] = useState([90]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 max-w-4xl"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Settings</h1>
        <p className="text-slate-400 mt-1">Manage your CloudPulse dashboard preferences and integrations</p>
      </div>

      <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-2">Single Sign-On (SSO)</h2>
        <p className="text-sm text-slate-400 mb-6">Manage authentication settings</p>
        
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 flex items-center justify-between">
          <div className="text-sm text-slate-300">SSO authentication required for cloud access</div>
          <button className="text-sm font-medium bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded-lg transition-colors">
            Sign In with SSO
          </button>
        </div>
      </section>

      <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-6">Cloud Provider Connections</h2>
        
        <div className="space-y-4 mb-6">
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-orange-400">AWS</span>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-slate-200">AWS</h3>
                  <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase rounded border border-green-500/20">Connected</span>
                </div>
                <div className="text-xs text-slate-400">123456789012 • us-east-1 • Synced 2 min ago</div>
              </div>
            </div>
            <div className="flex gap-2 ml-14 md:ml-0">
              <button className="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 px-3 py-1.5 rounded transition-colors">Rotate Keys</button>
              <button className="text-xs font-medium bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-3 py-1.5 rounded transition-colors">Disconnect</button>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-700 rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-blue-400">GCP</span>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-slate-200">GCP</h3>
                  <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase rounded border border-green-500/20">Connected</span>
                </div>
                <div className="text-xs text-slate-400">my-project-id • us-central1 • Synced 5 min ago</div>
              </div>
            </div>
            <div className="flex gap-2 ml-14 md:ml-0">
              <button className="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 px-3 py-1.5 rounded transition-colors">Rotate Keys</button>
              <button className="text-xs font-medium bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-3 py-1.5 rounded transition-colors">Disconnect</button>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-700 border-dashed rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 opacity-50">
                <span className="text-xs font-bold text-blue-500">AZ</span>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-slate-400">Azure</h3>
                  <span className="px-2 py-0.5 bg-slate-800 text-slate-500 text-[10px] font-bold uppercase rounded border border-slate-700">Disconnected</span>
                </div>
                <div className="text-xs text-slate-500">Not configured</div>
              </div>
            </div>
            <div className="ml-14 md:ml-0">
              <button className="text-xs font-medium bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded transition-colors">Connect Azure</button>
            </div>
          </div>
        </div>

        <div className="flex gap-3 text-xs text-slate-400 bg-slate-900 rounded-lg p-4">
          <Key className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
          <ul className="space-y-1">
            <li>• Read-only access to CloudWatch, Monitoring, and Azure Monitor</li>
            <li>• IAM permissions for resource inspection</li>
            <li>• Cost and billing data access (optional)</li>
          </ul>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <h2 className="text-lg font-semibold text-slate-100 mb-6">Automation & Policies</h2>
          
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-slate-200 mb-1">Auto-Remediation</div>
                <div className="text-xs text-slate-400 leading-relaxed">Execute approved remediation scripts automatically when anomalies are detected</div>
              </div>
              <Switch checked={autoRemediate} onCheckedChange={setAutoRemediate} />
            </div>

            <div className="border-t border-slate-700 pt-6">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <div className="text-sm font-medium text-slate-200 mb-1">Confidence Threshold</div>
                  <div className="text-xs text-slate-400 max-w-[200px]">Only execute remediations with AI confidence above this threshold</div>
                </div>
                <span className="text-2xl font-bold text-teal-400">{confidence[0]}%</span>
              </div>
              <Slider 
                defaultValue={[90]} max={100} min={50} step={1} 
                value={confidence} onValueChange={setConfidence}
                className="py-4"
              />
            </div>
          </div>
        </section>

        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <h2 className="text-lg font-semibold text-slate-100 mb-6">Notifications</h2>
          
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-slate-200 mb-1">Email Alerts</div>
                <div className="text-xs text-slate-400">Receive alerts for critical anomalies</div>
              </div>
              <Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} />
            </div>

            <input 
              type="email" 
              defaultValue="john.doe@company.com" 
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-teal-500"
            />

            <div className="border-t border-slate-700 pt-6 flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-slate-200 mb-1">Slack Integration</div>
                <div className="text-xs text-slate-400">Send alerts to your team's channel</div>
              </div>
              <button className="text-xs font-medium bg-slate-900 hover:bg-slate-700 text-slate-300 border border-slate-700 px-3 py-2 rounded transition-colors">
                Configure Slack
              </button>
            </div>
          </div>
        </section>
      </div>

      <section className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-lg font-semibold text-slate-100">AI Model Configuration</h2>
          <span className="px-2.5 py-0.5 text-xs font-medium bg-teal-500/10 text-teal-400 rounded-full border border-teal-500/20">
            Powered by Ollama
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-slate-200">llama3.2:7b</h3>
              <p className="text-xs text-slate-400 mt-1">Used for RCA and anomaly detection</p>
            </div>
            <div className="flex items-center gap-1.5 bg-green-500/10 text-green-400 px-2 py-1 rounded text-xs font-bold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Active
            </div>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-slate-200">codellama:13b</h3>
              <p className="text-xs text-slate-400 mt-1">Used for Terraform script generation</p>
            </div>
            <div className="flex items-center gap-1.5 bg-green-500/10 text-green-400 px-2 py-1 rounded text-xs font-bold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Active
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/50 rounded-lg p-4 border border-slate-800">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-slate-500" />
            <p className="text-xs text-slate-400">
              All AI processing runs locally on your infrastructure. No data is sent to external AI services.
            </p>
          </div>
          <button className="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 px-4 py-2 rounded transition-colors whitespace-nowrap">
            Configure Ollama Settings
          </button>
        </div>
      </section>
    </motion.div>
  );
}
