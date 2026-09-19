"use client";

import React, { useState } from "react";
import Link from "next/link";

interface OsmNavbarProps {
  onOpenHelpline?: () => void;
  onOpenSettings?: () => void;
  onToggleComfort?: () => void;
  comfortMode?: boolean;
}

export default function OsmNavbar({
  onOpenHelpline,
  onOpenSettings,
  onToggleComfort,
  comfortMode = false,
}: OsmNavbarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header
      className="bg-white/80 backdrop-blur-md border-b border-white/60 sticky top-0 z-50 shadow-sm"
      data-purpose="portal-navigation-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Left: Portal Branding and Subtitle */}
          <Link href="/" className="flex items-center gap-3.5 group shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#4F17E6] to-[#BD64E8] flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              O
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  OSM
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Easy Mode
                </span>
              </div>
              <p className="text-xs font-medium text-slate-400">
                Simple Online Evaluation Portal
              </p>
            </div>
          </Link>

          {/* Middle: Friendly Simplified Search */}
          <div className="hidden md:flex flex-1 max-w-lg mx-6">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search exam paper, roll number, or question..."
                className="w-full bg-slate-50 text-slate-700 text-sm pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:bg-white focus:border-[#4F17E6] focus:ring-2 focus:ring-purple-100 transition-all placeholder:text-slate-400 outline-none"
                data-purpose="global-simple-search"
              />
              <div className="absolute left-3.5 top-3.5 text-slate-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Right: Teacher Greeting & Profile Avatar */}
          <div className="flex items-center gap-4">
            {/* Text Enlarger / Comfort Toggle for older evaluators */}
            <button
              onClick={onToggleComfort}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                comfortMode
                  ? "bg-purple-100 text-purple-800 border border-purple-300"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600"
              }`}
              title="Adjust interface text size"
              type="button"
            >
              <span className="text-sm font-bold">A</span>
              <span className="text-base font-bold">A</span>
              <span className="ml-1">Comfort View</span>
            </button>

            {/* Help Hotline Quick Pill */}
            <button
              onClick={onOpenHelpline}
              className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 px-3.5 py-2 rounded-xl border border-purple-200 transition cursor-pointer"
            >
              <svg
                className="w-4 h-4 text-purple-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Teacher Helpline
            </button>

            {/* Profile Badge */}
            <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center font-bold text-amber-800 text-sm shadow-sm">
                PV
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-sm font-bold text-slate-800 leading-tight">
                  Prof. Vance
                </div>
                <div className="text-xs text-slate-400">Senior Evaluator</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
