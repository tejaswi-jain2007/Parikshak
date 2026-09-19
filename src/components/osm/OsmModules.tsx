"use client";

import React, { useState } from "react";
import Link from "next/link";

interface OsmModulesProps {
  onOpenRubrics?: () => void;
  onOpenHelp?: () => void;
  onOpenSettings?: () => void;
}

export default function OsmModules({
  onOpenRubrics,
  onOpenHelp,
  onOpenSettings,
}: OsmModulesProps) {
  const [viewMode, setViewMode] = useState<"standard" | "grid">("standard");

  return (
    <section className="space-y-4" data-purpose="core-workspace-grid">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Your Evaluation Modules
          </h2>
          <p className="text-xs text-slate-500">
            Pick any workspace to begin your work today
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-200/70 p-1 rounded-xl text-xs font-bold text-slate-600">
          <span
            onClick={() => setViewMode("standard")}
            className={`px-3 py-1 rounded-lg transition cursor-pointer ${
              viewMode === "standard"
                ? "bg-white text-slate-900 shadow-sm"
                : "hover:text-slate-900"
            }`}
          >
            Standard View
          </span>
          <span
            onClick={() => setViewMode("grid")}
            className={`px-3 py-1 rounded-lg transition cursor-pointer ${
              viewMode === "grid"
                ? "bg-white text-slate-900 shadow-sm"
                : "hover:text-slate-900"
            }`}
          >
            Grid Only
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Module 1: Purple Squircle - Start Grading */}
        <Link href="/evaluation" className="block">
          <article className="module-card group bg-white p-6 rounded-3xl border border-slate-200/90 shadow-soft-card hover:shadow-hover-card transition-all duration-200 flex flex-col justify-between cursor-pointer h-full">
            <div>
              <div className="flex items-start justify-between mb-5">
                <div className="squircle-shape w-20 h-20 bg-[#BD64E8] text-white shadow-squircle-glow">
                  <svg
                    className="w-10 h-10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800">
                  18 Sheets Waiting
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#BD64E8] transition">
                Start Grading
              </h3>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                Step-by-step evaluator screen with high-contrast zooms, digital red pen, and AI scoring hints.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Primary Task</span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-purple-600 group-hover:translate-x-1 transition">
                Open Workspace
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </article>
        </Link>

        {/* Module 2: Sky Blue Squircle - Rubrics & Guidelines */}
        <article
          onClick={onOpenRubrics}
          className="module-card group bg-white p-6 rounded-3xl border border-slate-200/90 shadow-soft-card hover:shadow-hover-card transition-all duration-200 flex flex-col justify-between cursor-pointer h-full"
        >
          <div>
            <div className="flex items-start justify-between mb-5">
              <div className="squircle-shape w-20 h-20 bg-[#2EA9FF] text-white shadow-squircle-glow">
                <svg
                  className="w-10 h-10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800">
                Verified Answer Key
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#2EA9FF] transition">
              Rubrics &amp; Guidelines
            </h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              Official university marking schemes, model solutions, and point breakdown for every question.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Reference Doc</span>
            <span className="inline-flex items-center gap-1 text-sm font-bold text-sky-600 group-hover:translate-x-1 transition">
              View Key
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </article>

        {/* Module 3: Pink Squircle - Second Opinions */}
        <Link href="/moderation" className="block">
          <article className="module-card group bg-white p-6 rounded-3xl border border-slate-200/90 shadow-soft-card hover:shadow-hover-card transition-all duration-200 flex flex-col justify-between cursor-pointer h-full">
            <div>
              <div className="flex items-start justify-between mb-5">
                <div className="squircle-shape w-20 h-20 bg-[#F85BB5] text-white shadow-squircle-glow">
                  <svg
                    className="w-10 h-10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-100 text-pink-800">
                  3 To Check
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#F85BB5] transition">
                Second Opinions
              </h3>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                Ambiguous answers or student handwriting flags that you requested the Head Examiner to review.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Collaboration</span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-pink-600 group-hover:translate-x-1 transition">
                Review Flags
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </article>
        </Link>

        {/* Module 4: Royal Purple/Indigo Squircle - Student Scores & Results */}
        <Link href="/analytics" className="block">
          <article className="module-card group bg-white p-6 rounded-3xl border border-slate-200/90 shadow-soft-card hover:shadow-hover-card transition-all duration-200 flex flex-col justify-between cursor-pointer h-full">
            <div>
              <div className="flex items-start justify-between mb-5">
                <div className="squircle-shape w-20 h-20 bg-[#4F17E6] text-white shadow-squircle-glow">
                  <svg
                    className="w-10 h-10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
                  Class Avg: 74%
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#4F17E6] transition">
                Scores &amp; Results
              </h3>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                Clean visual breakdown of your completed batch scores, grade tallies, and class averages.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Evaluation Records</span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-indigo-600 group-hover:translate-x-1 transition">
                See Marks
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </article>
        </Link>

        {/* Module 5: Sunny Yellow Squircle - Help & Guidance */}
        <article
          onClick={onOpenHelp}
          className="module-card group bg-white p-6 rounded-3xl border border-slate-200/90 shadow-soft-card hover:shadow-hover-card transition-all duration-200 flex flex-col justify-between cursor-pointer h-full"
          id="help-section"
        >
          <div>
            <div className="flex items-start justify-between mb-5">
              <div className="squircle-shape w-20 h-20 bg-[#FCD34D] text-slate-900 shadow-squircle-glow">
                <svg
                  className="w-10 h-10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                24/7 Teacher Line
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition">
              Help &amp; Guidance
            </h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              2-minute video tutorials, friendly FAQs, and direct phone assistance for any portal questions.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Support</span>
            <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-700 group-hover:translate-x-1 transition">
              Get Help
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </article>

        {/* Module 6: Muted Slate Gray Squircle - Examiner Settings */}
        <article
          onClick={onOpenSettings}
          className="module-card group bg-white p-6 rounded-3xl border border-slate-200/90 shadow-soft-card hover:shadow-hover-card transition-all duration-200 flex flex-col justify-between cursor-pointer h-full"
        >
          <div>
            <div className="flex items-start justify-between mb-5">
              <div className="squircle-shape w-20 h-20 bg-[#C4CED7] text-slate-700 shadow-squircle-glow">
                <svg
                  className="w-10 h-10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-200 text-slate-700">
                Gentle Pace
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-slate-600 transition">
              Portal Settings
            </h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              Personalize font size, turn off timers, adjust auto-save intervals, and set comfortable screen tones.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Preferences</span>
            <span className="inline-flex items-center gap-1 text-sm font-bold text-slate-700 group-hover:translate-x-1 transition">
              Adjust
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </article>

      </div>
    </section>
  );
}
