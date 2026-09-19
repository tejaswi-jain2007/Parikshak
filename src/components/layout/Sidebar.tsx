"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileText,
  Files,
  Brain,
  Shield,
  AlertTriangle,
  Users,
  BarChart3,
  RotateCcw,
  Database,
  FileBarChart,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Building2,
  GraduationCap,
  Globe
} from "lucide-react";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, href: "/" },
  { id: "board-admin", label: "Board Portal", icon: Building2, href: "/board-admin" },
  { id: "teacher-dashboard", label: "Teacher Desk", icon: GraduationCap, href: "/teacher-dashboard" },
  { id: "student-portal", label: "Student Portal", icon: Globe, href: "/student-portal" },
  { id: "examinations", label: "Examinations", icon: FileText, href: "/examinations" },
  { id: "answersheets", label: "Answer Sheets", icon: Files, href: "/answersheets" },
  { id: "evaluation", label: "AI Evaluation", icon: Brain, href: "/evaluation", badge: 3 },
  { id: "moderation", label: "Moderation", icon: Shield, href: "/moderation", badge: 4 },
  { id: "anomalies", label: "Anomalies", icon: AlertTriangle, href: "/anomalies", badge: 5 },
  { id: "examiners", label: "Examiners", icon: Users, href: "/examiners" },
  { id: "analytics", label: "Analytics", icon: BarChart3, href: "/analytics" },
  { id: "reevaluation", label: "Re-evaluation", icon: RotateCcw, href: "/reevaluation", badge: 2 },
  { id: "memory", label: "Examiner Memory", icon: Database, href: "/memory" },
  { id: "reports", label: "Reports", icon: FileBarChart, href: "/reports" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col fixed left-0 top-0 h-screen z-40 transition-all duration-300",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
      style={{ backgroundColor: "var(--bg-sidebar)" }}
    >
      {/* Logo */}
      <div className={cn(
        "flex items-center h-16 px-4 border-b border-white/10",
        collapsed ? "justify-center" : "gap-3"
      )}>
        <div className="w-9 h-9 rounded-xl ai-gradient flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <h1 className="text-white font-bold text-lg tracking-tight">Parikshak</h1>
            <p className="text-slate-400 text-[10px] font-medium tracking-wider uppercase">AI Evaluation</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "sidebar-nav-item flex items-center gap-3 px-3 py-2.5 text-sm font-medium group relative",
                isActive
                  ? "active text-white"
                  : "text-slate-400 hover:text-white",
                collapsed && "justify-center px-0"
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className={cn(
                "w-[18px] h-[18px] flex-shrink-0 transition-colors",
                isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300"
              )} />
              {!collapsed && (
                <>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto bg-indigo-500/20 text-indigo-300 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {collapsed && item.badge && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-indigo-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-indigo-400 rounded-r-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="px-3 py-3 border-t border-white/10">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 py-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-all text-sm"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
