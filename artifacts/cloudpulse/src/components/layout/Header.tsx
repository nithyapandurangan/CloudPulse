import { useState, useRef, useEffect } from "react";
import { Moon, Sun, Bell, Menu, X, AlertTriangle, Info, CheckCircle, Clock } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useLocation } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";

const routeNames: Record<string, string> = {
  "/": "Dashboard",
  "/telemetry": "Telemetry",
  "/anomalies": "Anomalies",
  "/ask": "Ask CloudPulse",
  "/carbon": "Carbon Intelligence",
  "/costs": "Cost & Carbon",
  "/remediation": "Remediation",
  "/audit": "Audit Log",
  "/settings": "Settings",
};

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "critical" | "warning" | "info" | "success";
  read: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    title: "Critical: CPU Spike Detected",
    description: "AWS us-east-1 EC2 instances at 300% above baseline for 45 mins.",
    time: "2 min ago",
    type: "critical",
    read: false,
  },
  {
    id: "n2",
    title: "Memory Leak Pattern — GCP",
    description: "Gradual memory increase in Cloud Run service. Confidence: 87%.",
    time: "28 min ago",
    type: "warning",
    read: false,
  },
  {
    id: "n3",
    title: "Remediation Applied Successfully",
    description: "Auto-scaling policy updated on 4 Azure instances in westus2.",
    time: "1 hr ago",
    type: "success",
    read: false,
  },
];

const notifIcons = {
  critical: <AlertTriangle className="w-4 h-4 text-red-400" />,
  warning: <AlertTriangle className="w-4 h-4 text-amber-400" />,
  info: <Info className="w-4 h-4 text-blue-400" />,
  success: <CheckCircle className="w-4 h-4 text-teal-400" />,
};

const notifBorder = {
  critical: "border-red-500/40 bg-red-500/5",
  warning: "border-amber-500/40 bg-amber-500/5",
  info: "border-blue-500/40 bg-blue-500/5",
  success: "border-teal-500/40 bg-teal-500/5",
};

interface HeaderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export function Header({ collapsed, setCollapsed }: HeaderProps) {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getBreadcrumb = () => {
    if (routeNames[location]) return routeNames[location];
    if (location.startsWith("/rca/")) return "RCA Analysis";
    return "Dashboard";
  };

  const markAllRead = () =>
    setNotifications(ns => ns.map(n => ({ ...n, read: true })));

  const dismiss = (id: string) =>
    setNotifications(ns => ns.filter(n => n.id !== id));

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    if (notifOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [notifOpen]);

  return (
    <header
      className="fixed top-0 right-0 z-40 flex h-[60px] items-center justify-between border-b border-slate-700 bg-slate-900/90 px-6 backdrop-blur-md transition-all duration-300"
      style={{ left: collapsed ? "60px" : "260px" }}
    >
      <div className="flex items-center gap-4">
        <button
          className="md:hidden text-slate-400 hover:text-slate-100"
          onClick={() => setCollapsed(!collapsed)}
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="text-sm font-medium text-slate-400 flex items-center">
          <span>CloudPulse</span>
          <span className="mx-2 text-slate-600">/</span>
          <span className="text-slate-100">{getBreadcrumb()}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative flex items-center" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(o => !o)}
            className="text-slate-400 hover:text-slate-100 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-10 w-80 rounded-xl border border-slate-700 bg-slate-900 shadow-2xl shadow-black/50 z-50 overflow-hidden"
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-teal-400" />
                    <span className="text-sm font-semibold text-slate-100">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-bold">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-[11px] text-teal-400 hover:text-teal-300 transition-colors font-medium"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                {/* List */}
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 gap-2 text-slate-500">
                      <CheckCircle className="w-8 h-8" />
                      <p className="text-sm">All caught up!</p>
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div
                        key={n.id}
                        className={`flex gap-3 px-4 py-3 border-b border-slate-800 last:border-0 transition-colors ${n.read ? "opacity-60" : ""}`}
                      >
                        <div className={`mt-0.5 shrink-0 w-7 h-7 rounded-lg border flex items-center justify-center ${notifBorder[n.type]}`}>
                          {notifIcons[n.type]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-semibold leading-snug ${n.read ? "text-slate-400" : "text-slate-100"}`}>
                            {n.title}
                          </p>
                          <p className="text-[11px] text-slate-500 leading-snug mt-0.5 line-clamp-2">
                            {n.description}
                          </p>
                          <div className="flex items-center gap-1 mt-1.5 text-[10px] text-slate-600">
                            <Clock className="w-3 h-3" />
                            {n.time}
                          </div>
                        </div>
                        <button
                          onClick={() => dismiss(n.id)}
                          className="shrink-0 text-slate-600 hover:text-slate-400 transition-colors mt-0.5"
                          aria-label="Dismiss"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer */}
                {notifications.length > 0 && (
                  <div className="px-4 py-2 border-t border-slate-700 text-center">
                    <button className="text-[11px] text-teal-400 hover:text-teal-300 transition-colors font-medium">
                      View all in Audit Log →
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="text-slate-400 hover:text-slate-100 transition-colors"
          aria-label="Toggle theme"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>

        <div className="h-6 w-px bg-slate-700" />
        <Avatar className="h-8 w-8 ring-2 ring-slate-800 cursor-pointer">
          <AvatarFallback className="bg-teal-600 text-xs text-white">
            JD
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
