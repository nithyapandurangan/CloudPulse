import { useState } from "react";
import { Moon, Bell, Menu } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useLocation } from "wouter";

const routeNames: Record<string, string> = {
  "/": "Overview",
  "/telemetry": "Telemetry",
  "/anomalies": "Anomalies",
  "/ask": "Ask CloudPulse",
  "/carbon": "Carbon Intelligence",
  "/costs": "Cost & Carbon",
  "/remediation": "Remediation",
  "/audit": "Audit Log",
  "/settings": "Settings",
};

interface HeaderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export function Header({ collapsed, setCollapsed }: HeaderProps) {
  const [location] = useLocation();

  const getBreadcrumb = () => {
    if (routeNames[location]) return routeNames[location];
    if (location.startsWith("/rca/")) return "RCA Analysis";
    return "Dashboard";
  };

  return (
    <header
      className="fixed top-0 right-0 z-40 flex h-[60px] items-center justify-between border-b border-slate-700 bg-slate-900/80 px-6 backdrop-blur-md transition-all duration-300"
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
        <button className="text-slate-400 hover:text-slate-100 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            3
          </span>
        </button>
        <button className="text-slate-400 hover:text-slate-100 transition-colors">
          <Moon className="w-5 h-5" />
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
