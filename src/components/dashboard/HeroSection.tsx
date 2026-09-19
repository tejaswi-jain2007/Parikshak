"use client";

import React from "react";
import { currentExam } from "@/data/mockData";
import AIStatusBadge from "@/components/ui/AIStatusBadge";
import { CircularProgress } from "@/components/ui/ProgressBar";
import { BookOpen, Sparkles } from "lucide-react";

export default function HeroSection() {
  const progress = Math.round((currentExam.evaluatedSheets / currentExam.totalSheets) * 100);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 p-6 md:p-8 animate-fade-in">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
        backgroundSize: '24px 24px',
      }} />
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

      <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <AIStatusBadge status="online" size="md" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
            AI Examination Evaluation Center
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl leading-relaxed">
            Upload handwritten answer sheets, configure the evaluation rubric, and let Parikshak automatically evaluate, verify and explain the results.
          </p>
          <div className="flex items-center gap-2 mt-4 px-3 py-2 bg-white/5 rounded-xl border border-white/10 w-fit">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-slate-300">Current Exam:</span>
            <span className="text-sm font-semibold text-white">{currentExam.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-6 bg-white/5 rounded-2xl border border-white/10 p-5 backdrop-blur-sm">
          <CircularProgress
            value={currentExam.evaluatedSheets}
            max={currentExam.totalSheets}
            size={90}
            strokeWidth={7}
          />
          <div>
            <p className="text-3xl font-bold text-white">
              {currentExam.evaluatedSheets} <span className="text-lg text-slate-400 font-normal">/ {currentExam.totalSheets}</span>
            </p>
            <p className="text-sm text-slate-400">Answer Sheets Evaluated</p>
            <p className="text-sm font-semibold text-indigo-400 mt-1">{progress}% Complete</p>
          </div>
        </div>
      </div>
    </div>
  );
}
