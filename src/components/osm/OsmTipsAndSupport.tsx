"use client";

import React from "react";

import { Lightbulb, Check } from "lucide-react";

interface OsmTipsAndSupportProps {
  onOpenVideo?: () => void;
  onOpenSupport?: () => void;
}

export default function OsmTipsAndSupport({
  onOpenVideo,
  onOpenSupport,
}: OsmTipsAndSupportProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-black text-slate-900 tracking-tight">
        Evaluator Friendly Tips
      </h2>

      {/* Did You Know Tips Box */}
      <div className="bg-gradient-to-br from-amber-50/70 to-orange-50/40 p-6 rounded-3xl border border-amber-200/70 space-y-4">
        <div className="flex items-center gap-2.5 text-amber-900 font-bold text-sm">
          <Lightbulb className="w-5 h-5 text-amber-600" />
          <span>Did You Know?</span>
        </div>
        <ul className="space-y-3 text-xs text-amber-950/80 leading-relaxed font-medium">
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>
              <strong>Easy Zoom:</strong> Scroll your mouse wheel or press{" "}
              <kbd className="px-1.5 py-0.5 bg-white rounded border border-amber-200 text-[10px]">
                Ctrl +
              </kbd>{" "}
              to inspect handwritten answers.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>
              <strong>Total Auto-Sum:</strong> You never need to add marks manually. OSM totals all rubric sub-questions automatically to prevent calculation errors.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>
              <strong>Eye Comfort:</strong> Take a 5-minute pause every 15 answer sheets. Your place is saved instantly.
            </span>
          </li>
        </ul>
        <div className="pt-3 border-t border-amber-200/60">
          <button
            onClick={onOpenVideo}
            className="text-xs font-bold text-amber-800 hover:text-amber-900 flex items-center justify-between w-full cursor-pointer"
          >
            <span>View Quick 2-Minute Video Walkthrough</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Direct Hotline Phone Card */}
      <div
        onClick={onOpenSupport}
        className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center gap-3 hover:border-purple-300 transition cursor-pointer shadow-2xs"
      >
        <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-lg">
          📞
        </div>
        <div>
          <div className="text-xs font-bold text-slate-800">Evaluator Support Desk</div>
          <div className="text-xs text-slate-500">Toll-free: (800) 555-EVAL • Mon-Sat 8am-8pm</div>
        </div>
      </div>
    </div>
  );
}
