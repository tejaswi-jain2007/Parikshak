"use client";

import React from "react";

export default function OsmHero() {
  return (
    <section
      className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-purple-100/90 via-pink-50/90 to-amber-50/90 backdrop-blur-sm p-6 md:p-8 rounded-3xl border border-white/80 shadow-soft-card"
      data-purpose="welcome-banner"
    >
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-purple-200 text-xs font-semibold text-purple-700 mb-2 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Evaluation Session Live: Summer 2025
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Welcome back, Prof. Vance 👋
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-xl">
          Everything has been organized into 6 easy workspaces below. No complex menus, just clean and gentle grading.
        </p>
      </div>

      {/* Quick Session Indicator */}
      <div className="flex items-center gap-3 bg-white px-5 py-3.5 rounded-2xl border border-slate-200 shadow-sm self-start md:self-auto shrink-0">
        <div className="p-2.5 rounded-xl bg-purple-50 text-[#4F17E6]">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Today&apos;s Target
          </span>
          <span className="text-base font-bold text-slate-800">
            18 Answer Sheets Left
          </span>
        </div>
      </div>
    </section>
  );
}
