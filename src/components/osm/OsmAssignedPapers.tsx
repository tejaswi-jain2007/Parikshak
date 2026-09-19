"use client";

import React from "react";
import Link from "next/link";

export default function OsmAssignedPapers() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-slate-900 tracking-tight">
          Assigned Exam Papers
        </h2>
        <span className="text-xs font-semibold text-slate-500">
          Auto-saved 2 mins ago
        </span>
      </div>

      {/* Exam Paper Card 1 */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-soft-card space-y-4 hover:border-purple-300 transition">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-blue-100 text-blue-800">
                PHY-101
              </span>
              <span className="text-xs font-medium text-slate-500">
                Midterm Examination • 60 Total Sheets
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mt-1">
              Physics: Mechanics &amp; Wave Dynamics
            </h3>
          </div>
          <Link
            href="/evaluation"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-sm shadow-sm transition active:scale-95"
          >
            <span>Continue Evaluation</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>Progress (42 of 60 evaluated)</span>
            <span className="text-emerald-700">84% Finished</span>
          </div>
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: "84%" }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 pt-0.5">
            <span>Average checking speed: ~4.5 mins / paper</span>
            <span>18 Remaining</span>
          </div>
        </div>
      </div>

      {/* Exam Paper Card 2 (Scheduled) */}
      <div className="bg-white/80 p-6 rounded-3xl border border-slate-200/70 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-700">
              MTH-202
            </span>
            <span className="text-xs font-medium text-slate-500">
              Final Term Examination
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-800 mt-1">
            Calculus &amp; Linear Algebra
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Bundle opens automatically tomorrow at 09:00 AM
          </p>
        </div>
        <button
          className="px-4 py-2 bg-slate-100 text-slate-500 rounded-xl font-bold text-xs cursor-not-allowed"
          disabled
        >
          Unlocks Tomorrow
        </button>
      </div>
    </div>
  );
}
