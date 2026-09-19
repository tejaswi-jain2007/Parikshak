"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { pipelineStages, currentExam } from "@/data/mockData";
import Timeline from "@/components/ui/Timeline";
import ProgressBar from "@/components/ui/ProgressBar";
import AIStatusBadge from "@/components/ui/AIStatusBadge";
import StatCard from "@/components/ui/StatCard";
import {
  CheckCircle2,
  Loader2,
  Circle,
  Clock,
  FileCheck,
  AlertTriangle,
  Eye,
  Sparkles,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function ProgressDashboard() {
  const [progress, setProgress] = useState(42);
  const [isComplete, setIsComplete] = useState(false);
  const total = 60;

  // Simulate progress
  useEffect(() => {
    if (progress >= total) {
      setIsComplete(true);
      return;
    }
    const timer = setTimeout(() => {
      setProgress((p) => Math.min(p + 1, total));
    }, 2000);
    return () => clearTimeout(timer);
  }, [progress, total]);

  const stages = pipelineStages.map((s) => ({
    id: s.id,
    label: s.name,
    status: s.status as "completed" | "active" | "pending",
    detail: s.detail,
  }));

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI Evaluation in Progress</h1>
          <p className="text-sm text-slate-500 mt-1">{currentExam.name}</p>
        </div>
        <AIStatusBadge status={isComplete ? "verified" : "evaluating"} label={isComplete ? "Evaluation Complete" : "AI Evaluating"} />
      </div>

      {/* Main Progress */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-[var(--shadow-card)] p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-3xl font-bold text-slate-900">
              {progress} <span className="text-lg text-slate-400 font-normal">/ {total}</span>
            </p>
            <p className="text-sm text-slate-500">Answer Sheets Processed</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold ai-gradient-text">{Math.round((progress / total) * 100)}%</p>
            <p className="text-xs text-slate-500">Complete</p>
          </div>
        </div>
        <ProgressBar value={progress} max={total} variant="gradient" size="lg" showValue={false} animated={!isComplete} />

        {!isComplete && (
          <div className="flex items-center gap-2 mt-3 text-sm text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
            <span>Processing answer sheet {progress + 1} of {total}...</span>
            <span className="text-slate-400">• Est. {Math.ceil((total - progress) * 0.5)} min remaining</span>
          </div>
        )}
      </div>

      {/* Pipeline */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-[var(--shadow-card)] p-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-5">AI Evaluation Pipeline</h3>
        <Timeline items={stages} direction="horizontal" />
      </div>

      {/* Completion Summary */}
      {isComplete && (
        <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-6 animate-scale-in">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <h3 className="text-lg font-bold text-emerald-800">Evaluation Complete</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="bg-white rounded-xl border border-emerald-200 p-4 text-center">
              <p className="text-2xl font-bold text-emerald-700">56</p>
              <p className="text-xs text-emerald-600 font-medium">Automatically Evaluated</p>
            </div>
            <div className="bg-white rounded-xl border border-amber-200 p-4 text-center">
              <p className="text-2xl font-bold text-amber-700">3</p>
              <p className="text-xs text-amber-600 font-medium">Verification Cases</p>
            </div>
            <div className="bg-white rounded-xl border border-red-200 p-4 text-center">
              <p className="text-2xl font-bold text-red-700">1</p>
              <p className="text-xs text-red-600 font-medium">Human Review</p>
            </div>
          </div>
          <Link href="/evaluation">
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-xl hover:bg-emerald-700 transition-colors">
              <Eye className="w-4 h-4" />
              Open AI Evaluation Workspace
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      )}

      {/* Live Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Avg Confidence" value="91%" icon={Sparkles} iconBg="bg-indigo-50" iconColor="text-indigo-600" />
        <StatCard label="Processing Time" value="3m 42s" icon={Clock} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <StatCard label="Auto-Evaluated" value={isComplete ? "56" : String(Math.max(0, progress - 4))} icon={FileCheck} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
        <StatCard label="Flagged for Review" value={isComplete ? "4" : String(Math.floor(progress * 0.07))} icon={AlertTriangle} iconBg="bg-amber-50" iconColor="text-amber-600" />
      </div>
    </div>
  );
}
