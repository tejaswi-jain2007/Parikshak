"use client";

import React, { useState } from "react";
import {
  X,
  FileText,
  HelpCircle,
  Sliders,
  Headphones,
  Play,
  CheckCircle2,
  PhoneCall,
  Volume2,
  Sun,
  Type,
  Clock,
  Sparkles,
  Download,
} from "lucide-react";

interface OsmModalsProps {
  activeModal: "rubrics" | "help" | "settings" | "helpline" | "video" | null;
  onClose: () => void;
  comfortMode: boolean;
  onToggleComfort: () => void;
}

export default function OsmModals({
  activeModal,
  onClose,
  comfortMode,
  onToggleComfort,
}: OsmModalsProps) {
  const [fontSize, setFontSize] = useState("normal");
  const [autoSaveInterval, setAutoSaveInterval] = useState("2");
  const [eyeComfortTone, setEyeComfortTone] = useState("warm");
  const [selectedSubject, setSelectedSubject] = useState("phy101");

  if (!activeModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-100 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* ── 1. RUBRICS & GUIDELINES MODAL ── */}
        {activeModal === "rubrics" && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center shadow-xs">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Rubrics &amp; Marking Guidelines
                </h3>
                <p className="text-xs text-slate-400">
                  Official university verified marking schemes &amp; model answers
                </p>
              </div>
            </div>

            {/* Subject Selector Tabs */}
            <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
              <button
                onClick={() => setSelectedSubject("phy101")}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  selectedSubject === "phy101"
                    ? "bg-white text-sky-700 shadow-2xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                PHY-101: Mechanics &amp; Wave Dynamics
              </button>
              <button
                onClick={() => setSelectedSubject("mth202")}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  selectedSubject === "mth202"
                    ? "bg-white text-sky-700 shadow-2xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                MTH-202: Calculus &amp; Linear Algebra
              </button>
            </div>

            {/* Rubrics Content */}
            <div className="space-y-4">
              <div className="border border-slate-200/80 rounded-2xl p-4 bg-slate-50/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-sky-800 bg-sky-100 px-2 py-0.5 rounded-md">
                    Question 1 (10 Marks)
                  </span>
                  <span className="text-xs text-slate-500 font-semibold">Standard Model Key</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">
                  Derive wave equation for a damped harmonic oscillator.
                </h4>
                <div className="space-y-2 text-xs text-slate-600">
                  <div className="flex items-start justify-between gap-4 p-2 bg-white rounded-xl border border-slate-100">
                    <span>• Correct differential equation setup with damping term $b(dx/dt)$</span>
                    <span className="font-bold text-sky-700 shrink-0">+3.0 Marks</span>
                  </div>
                  <div className="flex items-start justify-between gap-4 p-2 bg-white rounded-xl border border-slate-100">
                    <span>• Characteristic auxiliary equation roots derivation (&lambda;<sub>1,2</sub>)</span>
                    <span className="font-bold text-sky-700 shrink-0">+4.0 Marks</span>
                  </div>
                  <div className="flex items-start justify-between gap-4 p-2 bg-white rounded-xl border border-slate-100">
                    <span>• Final sinusoidal envelope solution &amp; physical interpretation</span>
                    <span className="font-bold text-sky-700 shrink-0">+3.0 Marks</span>
                  </div>
                </div>
              </div>

              <div className="border border-slate-200/80 rounded-2xl p-4 bg-slate-50/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-sky-800 bg-sky-100 px-2 py-0.5 rounded-md">
                    Question 2 (15 Marks)
                  </span>
                  <span className="text-xs text-slate-500 font-semibold">Numerical Calculation</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">
                  Calculate phase velocity and group velocity for dispersive medium.
                </h4>
                <p className="text-xs text-slate-500">
                  Full credit must be awarded if student utilized Rayleigh relation instead of classical differentiation.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={onClose}
                className="px-5 py-2 text-xs font-bold text-slate-600 hover:text-slate-800"
              >
                Close
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2 text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-full shadow-xs"
              >
                Got It
              </button>
            </div>
          </div>
        )}

        {/* ── 2. HELP & GUIDANCE MODAL ── */}
        {activeModal === "help" && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center shadow-xs">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Evaluator Help &amp; Tutorials
                </h3>
                <p className="text-xs text-slate-400">
                  Quick tips, video walkthroughs, and frequent evaluator questions
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-200/60">
                <div className="flex items-center gap-2 mb-2 text-amber-900 font-bold text-sm">
                  <Play className="w-4 h-4 fill-amber-700 text-amber-700" />
                  Quick Walkthrough
                </div>
                <p className="text-xs text-slate-600 mb-3">
                  A 2-minute demonstration on zoom gestures, digital pen tools, and mark auto-calculation.
                </p>
                <button
                  onClick={onClose}
                  className="w-full py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-bold rounded-xl transition-colors"
                >
                  Watch Video (2:15)
                </button>
              </div>

              <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-200/60">
                <div className="flex items-center gap-2 mb-2 text-purple-900 font-bold text-sm">
                  <Headphones className="w-4 h-4 text-purple-700" />
                  Direct Hotline
                </div>
                <p className="text-xs text-slate-600 mb-3">
                  Experiencing paper upload, illegible handwriting, or server latency? Call our desk anytime.
                </p>
                <div className="text-xs font-bold text-purple-800 bg-white p-2 rounded-xl border border-purple-100 text-center">
                  (800) 555-EVAL (3825)
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Frequently Asked Questions
              </h4>
              <div className="border border-slate-200 rounded-xl p-3 text-xs">
                <strong className="text-slate-800 block mb-1">
                  How does the AI assistance work?
                </strong>
                <p className="text-slate-500">
                  The AI reads student handwriting, highlights relevant equations matching your rubric, and pre-tallies points. You have 100% final override authority.
                </p>
              </div>
              <div className="border border-slate-200 rounded-xl p-3 text-xs">
                <strong className="text-slate-800 block mb-1">
                  What if a student used an unlisted method?
                </strong>
                <p className="text-slate-500">
                  Simply award points and click &ldquo;Save to Institutional Memory&rdquo; so OSM learns the alternative derivation for future papers.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── 3. PORTAL SETTINGS MODAL ── */}
        {activeModal === "settings" && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-200 text-slate-700 flex items-center justify-center shadow-xs">
                <Sliders className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Portal Settings &amp; Ergonomics
                </h3>
                <p className="text-xs text-slate-400">
                  Customize visual comfort, auto-save timers, and evaluation pacing
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm">
              
              {/* Comfort Mode Toggle */}
              <div className="flex items-center justify-between p-4 bg-purple-50/50 rounded-2xl border border-purple-100">
                <div>
                  <div className="font-bold text-slate-900 text-xs sm:text-sm">
                    Eye Comfort &amp; High Legibility
                  </div>
                  <div className="text-xs text-slate-500">
                    Warm screen tint, enlarged text fonts, and gentle contrast
                  </div>
                </div>
                <button
                  onClick={onToggleComfort}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    comfortMode ? "bg-purple-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      comfortMode ? "left-7" : "left-1"
                    }`}
                  />
                </button>
              </div>

              {/* Font Size Selection */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                  Text Legibility Scale
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["compact", "normal", "large"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setFontSize(size)}
                      className={`py-2 text-xs font-bold rounded-xl border capitalize transition-all ${
                        fontSize === size
                          ? "bg-purple-600 text-white border-purple-600 shadow-2xs"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Auto-Save Interval */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                  Background Auto-Save
                </label>
                <select
                  value={autoSaveInterval}
                  onChange={(e) => setAutoSaveInterval(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-purple-200"
                >
                  <option value="1">Every 1 Minute (High Safety)</option>
                  <option value="2">Every 2 Minutes (Standard Recommended)</option>
                  <option value="5">Every 5 Minutes</option>
                  <option value="instant">Instantly on every click</option>
                </select>
              </div>

            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={onClose}
                className="px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-xs"
              >
                Save Preferences
              </button>
            </div>
          </div>
        )}

        {/* ── 4. TEACHER HELPLINE MODAL ── */}
        {activeModal === "helpline" && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Teacher Helpline Support
                </h3>
                <p className="text-xs text-slate-400">
                  Instant priority connection for evaluators and head examiners
                </p>
              </div>
            </div>

            <div className="p-5 bg-gradient-to-r from-purple-50 via-indigo-50 to-pink-50 rounded-2xl border border-purple-100 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-white mx-auto flex items-center justify-center shadow-sm text-purple-600">
                <PhoneCall className="w-7 h-7 animate-bounce" />
              </div>
              <h4 className="text-lg font-black text-slate-900">
                Toll-Free Priority Line
              </h4>
              <div className="text-2xl font-extrabold text-purple-700 tracking-wide">
                (800) 555-EVAL
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Available Mon–Sat: 8:00 AM – 8:00 PM EST • Average wait: &lt; 30 seconds
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onClose}
                className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl text-center transition-colors"
              >
                Request Callback
              </button>
              <button
                onClick={onClose}
                className="py-2.5 px-4 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl text-center shadow-xs transition-colors"
              >
                Start Live Chat
              </button>
            </div>
          </div>
        )}

        {/* ── 5. VIDEO WALKTHROUGH MODAL ── */}
        {activeModal === "video" && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
                <Play className="w-6 h-6 fill-white" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  2-Minute Video Walkthrough
                </h3>
                <p className="text-xs text-slate-400">
                  Quick orientation on the OSM Simple Online Evaluation Portal
                </p>
              </div>
            </div>

            <div className="w-full aspect-video bg-slate-900 rounded-2xl relative overflow-hidden flex items-center justify-center group shadow-inner">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative text-center text-white space-y-2 p-6">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-white text-white translate-x-0.5" />
                </div>
                <div className="font-bold text-sm">Interactive Evaluator Training Demo</div>
                <div className="text-xs text-white/70">Click to stream high-definition tutorial</div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
