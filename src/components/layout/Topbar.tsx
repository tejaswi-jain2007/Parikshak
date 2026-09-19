"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuthRole } from "@/context/AuthRoleContext";
import {
  Search,
  Bell,
  Cpu,
  ChevronDown,
  Menu,
  X,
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
  Sparkles,
  LogOut,
  Settings,
  User,
  Building2,
  GraduationCap,
  UserCheck,
  Globe
} from "lucide-react";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, href: "/" },
  { id: "board-admin", label: "Board Portal", icon: Building2, href: "/board-admin" },
  { id: "teacher-dashboard", label: "Teacher Desk", icon: GraduationCap, href: "/teacher-dashboard" },
  { id: "student-portal", label: "Student Result Portal", icon: Globe, href: "/student-portal" },
  { id: "examinations", label: "Examinations", icon: FileText, href: "/examinations" },
  { id: "answersheets", label: "Answer Sheets", icon: Files, href: "/answersheets" },
  { id: "evaluation", label: "AI Evaluation", icon: Brain, href: "/evaluation" },
  { id: "moderation", label: "Moderation", icon: Shield, href: "/moderation" },
  { id: "anomalies", label: "Anomalies", icon: AlertTriangle, href: "/anomalies" },
  { id: "examiners", label: "Examiners", icon: Users, href: "/examiners" },
  { id: "analytics", label: "Analytics", icon: BarChart3, href: "/analytics" },
  { id: "reevaluation", label: "Re-evaluation", icon: RotateCcw, href: "/reevaluation" },
  { id: "memory", label: "Examiner Memory", icon: Database, href: "/memory" },
  { id: "reports", label: "Reports", icon: FileBarChart, href: "/reports" },
];

export default function Topbar() {
  const pathname = usePathname();
  const { session, openLoginModal } = useAuthRole();
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const notifications = [
    { id: 1, text: "AI evaluation completed for 5 answer sheets", time: "2 min ago", unread: true },
    { id: 2, text: "New anomaly detected in Q5 scoring pattern", time: "15 min ago", unread: true },
    { id: 3, text: "Re-evaluation request from Nikhil Desai", time: "1 hr ago", unread: true },
    { id: 4, text: "Moderation case MOD-1023 requires review", time: "2 hrs ago", unread: false },
  ];

  const getRoleBadge = () => {
    if (session.role === "BOARD_ADMIN") {
      return {
        label: `Board Admin: ${session.boardId}`,
        color: "bg-purple-100 text-purple-900 border-purple-300",
        icon: Building2,
      };
    }
    if (session.role === "STUDENT") {
      return {
        label: "Student Portal",
        color: "bg-emerald-100 text-emerald-900 border-emerald-300",
        icon: UserCheck,
      };
    }
    return {
      label: `${session.assignedSubject || "Physics"} Evaluator (${session.boardId})`,
      color: "bg-indigo-100 text-indigo-900 border-indigo-300",
      icon: GraduationCap,
    };
  };

  const roleBadge = getRoleBadge();

  return (
    <>
      <header className="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 flex items-center px-4 lg:px-6 gap-4">
        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile Logo */}
        <div className="lg:hidden flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg ai-gradient flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-slate-900">Parikshak</span>
        </div>

        {/* Role & Persona Switcher Pill */}
        <button
          onClick={openLoginModal}
          className={cn(
            "hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition shadow-2xs hover:scale-105 cursor-pointer",
            roleBadge.color
          )}
          title="Click to switch persona (Board Admin / Teacher / Student)"
        >
          <roleBadge.icon className="w-3.5 h-3.5" />
          <span>{roleBadge.label}</span>
          <ChevronDown className="w-3 h-3 opacity-60" />
        </button>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search exams, answer sheets, students..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 transition-all"
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
            />
            {searchOpen && (
              <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-xl border border-slate-200 p-3 animate-scale-in">
                <p className="text-xs text-slate-400 px-2 mb-2">Recent Searches</p>
                <button className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">PHY-101 — Physics Midterm</button>
                <button className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">Aarav Sharma — AS-001</button>
                <button className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">Q5 Scoring Anomaly</button>
              </div>
            )}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 ml-auto">
          {/* Mobile Role Switcher */}
          <button
            onClick={openLoginModal}
            className="sm:hidden p-2 text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
            title="Switch Role / Login"
          >
            <User className="w-4 h-4" />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>
            {notificationsOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 py-2 animate-scale-in">
                <div className="px-4 py-2 border-b border-slate-100">
                  <h3 className="text-sm font-semibold text-slate-900">Notifications</h3>
                </div>
                {notifications.map((n) => (
                  <button key={n.id} className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex gap-3">
                    {n.unread && <span className="w-2 h-2 bg-indigo-500 rounded-full mt-1.5 flex-shrink-0" />}
                    {!n.unread && <span className="w-2 h-2 mt-1.5 flex-shrink-0" />}
                    <div>
                      <p className={cn("text-sm", n.unread ? "text-slate-900 font-medium" : "text-slate-600")}>{n.text}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
                    </div>
                  </button>
                ))}
                <div className="px-4 py-2 border-t border-slate-100">
                  <button className="text-xs text-indigo-600 font-medium hover:text-indigo-700">View All Notifications</button>
                </div>
              </div>
            )}
          </div>

          {/* AI Engine Status */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full">
            <Cpu className="w-3.5 h-3.5 text-emerald-600" />
            <span className="status-dot status-dot-online" />
            <span className="text-xs font-medium text-emerald-700">AI Online</span>
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                {session.role === "BOARD_ADMIN" ? "BA" : session.role === "STUDENT" ? "ST" : "EX"}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-bold text-slate-900 leading-tight">{session.userName}</p>
                <p className="text-[10px] text-slate-500 leading-tight">
                  {session.role === "BOARD_ADMIN"
                    ? `Board Controller • ${session.boardId}`
                    : session.role === "STUDENT"
                    ? "Verified Candidate"
                    : `${session.assignedSubject || "Physics"} Evaluator`}
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 animate-scale-in">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-sm font-bold text-slate-900">{session.userName}</p>
                  <p className="text-xs text-slate-500">{session.boardName || session.boardId}</p>
                </div>
                <button
                  onClick={() => {
                    setProfileOpen(false);
                    openLoginModal();
                  }}
                  className="w-full text-left px-4 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4" /> Switch Persona / Board
                </button>
                <div className="border-t border-slate-100 mt-1 pt-1">
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      openLoginModal();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out / Change Role
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="overlay absolute inset-0" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 bg-slate-900 animate-slide-in-left">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl ai-gradient flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-white font-bold text-lg">Parikshak</h1>
                  <p className="text-slate-400 text-[10px] font-medium tracking-wider uppercase">AI Evaluation</p>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="py-4 px-3 space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      isActive ? "bg-indigo-500/10 text-white" : "text-slate-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <item.icon className={cn("w-[18px] h-[18px]", isActive ? "text-indigo-400" : "text-slate-500")} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Click outside handlers */}
      {(profileOpen || notificationsOpen) && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => { setProfileOpen(false); setNotificationsOpen(false); }}
        />
      )}
    </>
  );
}
