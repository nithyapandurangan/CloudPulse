import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Activity,
  AlertTriangle,
  Search,
  MessageSquare,
  Leaf,
  DollarSign,
  Wrench,
  ClipboardList,
  Settings,
  ChevronLeft,
  ChevronRight,
  CloudLightning,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const [location] = useLocation();

  const isCurrentRoute = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  const navGroups = [
    {
      label: "INTELLIGENCE",
      items: [
        { name: "Dashboard", path: "/", icon: LayoutDashboard },
        { name: "Telemetry", path: "/telemetry", icon: Activity },
        { name: "Anomalies", path: "/anomalies", icon: AlertTriangle, badge: "7" },
        { name: "RCA Analysis", path: "/rca/anomaly-1", icon: Search },
        { name: "Ask CloudPulse", path: "/ask", icon: MessageSquare, badge: "AI", badgeColor: "bg-blue-500/20 text-blue-400" },
      ],
    },
    {
      label: "OPTIMIZATION",
      items: [
        { name: "Carbon Intelligence", path: "/carbon", icon: Leaf, badge: "NEW", badgeColor: "bg-green-500/20 text-green-400" },
        { name: "Cost & Carbon", path: "/costs", icon: DollarSign },
        { name: "Remediation", path: "/remediation", icon: Wrench },
      ],
    },
    {
      label: "GOVERNANCE",
      items: [
        { name: "Audit Log", path: "/audit", icon: ClipboardList },
        { name: "Settings", path: "/settings", icon: Settings },
      ],
    },
  ];

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-slate-800 border-r border-slate-700 transition-all duration-300",
        collapsed ? "w-[60px]" : "w-[260px]"
      )}
    >
      <div className="flex h-[60px] items-center px-4 border-b border-slate-700 overflow-hidden shrink-0">
        <CloudLightning className="w-6 h-6 text-teal-500 shrink-0" />
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="ml-3 font-bold text-lg text-slate-100 tracking-wide whitespace-nowrap"
            >
              CloudPulse
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="flex-1 overflow-y-auto py-4 overflow-x-hidden flex flex-col gap-6">
        {navGroups.map((group, i) => (
          <div key={i} className="px-2 flex flex-col gap-1">
            {!collapsed && (
              <div className="px-3 mb-2 text-xs font-semibold text-slate-400 tracking-wider">
                {group.label}
              </div>
            )}
            {collapsed && <div className="h-4" />}
            {group.items.map((item) => {
              const active = isCurrentRoute(item.path);
              const Icon = item.icon;
              return (
                <Link key={item.path} href={item.path}>
                  <div
                    className={cn(
                      "flex items-center px-3 py-2 rounded-md cursor-pointer transition-colors relative group whitespace-nowrap",
                      active
                        ? "bg-slate-700/50 text-teal-400"
                        : "text-slate-300 hover:bg-slate-700/30 hover:text-slate-100"
                    )}
                  >
                    {active && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-full bg-teal-500 rounded-r-full" />
                    )}
                    <Icon className={cn("w-5 h-5 shrink-0", active ? "text-teal-400" : "text-slate-400 group-hover:text-slate-300")} />
                    {!collapsed && (
                      <>
                        <span className="ml-3 text-sm font-medium flex-1">
                          {item.name}
                        </span>
                        {item.badge && (
                          <span
                            className={cn(
                              "px-2 py-0.5 text-[10px] font-bold rounded-full ml-auto",
                              item.badgeColor || "bg-teal-500/20 text-teal-400"
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      <div className="p-2 mt-auto border-t border-slate-700 shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-md text-slate-400 hover:bg-slate-700 hover:text-slate-100 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          {!collapsed && <span className="ml-2 text-sm font-medium">Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
