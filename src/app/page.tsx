"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuthRole } from "@/context/AuthRoleContext";
import RegisterBoardModal from "@/components/modals/RegisterBoardModal";
import TeacherAuthModal from "@/components/modals/TeacherAuthModal";
import { ParikshakAPI } from "@/lib/api";
import {
  Sparkles,
  Building2,
  GraduationCap,
  Award,
  Search,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Clock,
  Zap,
  ArrowRight,
  Brain,
  Layers,
  BarChart3,
  Users,
  Check,
  Lock,
  Cpu,
  RefreshCw,
  EyeOff,
  Globe,
  ExternalLink,
  ChevronRight,
  ArrowUpRight,
  Star,
  Heart,
  Palette,
  Target,
  FileCheck2,
  LogIn
} from "lucide-react";

export default function ParikshakNotepadHomepage() {
  const { setRole } = useAuthRole();
  const [isBoardModalOpen, setIsBoardModalOpen] = useState(false);
  const [boardModalTab, setBoardModalTab] = useState<"LOGIN" | "REGISTER">("LOGIN");
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [teacherModalTab, setTeacherModalTab] = useState<"LOGIN" | "REGISTER">("LOGIN");
  const [activeTab, setActiveTab] = useState<"home" | "about" | "why" | "portals">("home");

  const openBoardLogin = () => {
    setBoardModalTab("LOGIN");
    setIsBoardModalOpen(true);
  };

  const openBoardRegister = () => {
    setBoardModalTab("REGISTER");
    setIsBoardModalOpen(true);
  };

  const openTeacherLogin = () => {
    setTeacherModalTab("LOGIN");
    setIsTeacherModalOpen(true);
  };

  const openTeacherRegister = () => {
    setTeacherModalTab("REGISTER");
    setIsTeacherModalOpen(true);
  };

  return (
    <div className="min-h-screen desk-mat text-slate-900 py-6 sm:py-12 px-3 sm:px-6 flex justify-center font-sans antialiased">
      {/* ── THE LINED NOTEBOOK CANVAS ── */}
      <div className="w-full max-w-4xl bg-[#fcfbf7] ruled-paper rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-300/80 overflow-hidden relative pb-16">
        
        {/* Top Paper Header Bar (Pill Navigation matching screenshot) */}
        <div className="pt-5 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-4">
          {/* Left Pill Navigation */}
          <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-100/90 p-1.5 rounded-full border border-slate-300/80 shadow-2xs text-[11px] font-bold">
            <button
              onClick={() => setActiveTab("home")}
              className={`px-3 py-1 rounded-full transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === "home"
                  ? "bg-amber-300 text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Star className="w-3 h-3 fill-slate-900" />
              <span>HOME</span>
            </button>
            <a
              href="#about-parikshak"
              className="px-2.5 py-1 text-slate-600 hover:text-slate-900 rounded-full transition"
            >
              ABOUT PARIKSHAK
            </a>
            <a
              href="#why-parikshak"
              className="px-2.5 py-1 text-slate-600 hover:text-slate-900 rounded-full transition"
            >
              WHY PARIKSHAK
            </a>
            <a
              href="#portals"
              className="px-2.5 py-1 text-slate-600 hover:text-slate-900 rounded-full transition"
            >
              PORTALS
            </a>
          </div>

          {/* Right Action Badges & Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <div className="flex items-center rounded-full border border-purple-300 bg-purple-50/90 p-0.5 shadow-2xs">
              <button
                onClick={openBoardLogin}
                className="px-2.5 py-1 text-purple-900 hover:bg-purple-200/60 rounded-full text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
              >
                <Building2 className="w-3 h-3 text-purple-700" />
                <span>Board Login</span>
              </button>
              <button
                onClick={openBoardRegister}
                className="px-2 py-1 text-purple-900 bg-purple-200 hover:bg-purple-300 rounded-full text-[10px] font-extrabold transition cursor-pointer"
              >
                Register
              </button>
            </div>

            <div className="flex items-center rounded-full border border-indigo-300 bg-indigo-50/90 p-0.5 shadow-2xs">
              <button
                onClick={openTeacherLogin}
                className="px-2.5 py-1 text-indigo-900 hover:bg-indigo-200/60 rounded-full text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
              >
                <GraduationCap className="w-3.5 h-3.5 text-indigo-700" />
                <span>Teacher Login</span>
              </button>
              <button
                onClick={openTeacherRegister}
                className="px-2 py-1 text-indigo-900 bg-indigo-200 hover:bg-indigo-300 rounded-full text-[10px] font-extrabold transition cursor-pointer"
              >
                Register
              </button>
            </div>

            <Link
              href="/student-portal"
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-[11px] font-bold transition flex items-center gap-1.5 shadow-2xs"
            >
              <Award className="w-3 h-3 text-emerald-400" />
              <span>Student Results</span>
            </Link>
          </div>
        </div>

        {/* ── HERO SECTION WITH HAND-DRAWN ANNOTATIONS ── */}
        <section className="px-6 sm:px-14 pt-12 pb-10 text-center relative">
          {/* Top Scribble: "the platform is" */}
          <div className="relative inline-block mb-3">
            <span className="font-handwriting text-lg text-slate-600 tracking-wide">
              the platform is
            </span>
            <svg
              className="w-20 h-2 mx-auto text-slate-400 stroke-current -mt-1"
              viewBox="0 0 80 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M2 5C24 2 56 2 78 5" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Floating Sticker Pill: Top Left */}
          <div className="hidden sm:block absolute left-10 top-16 transform -rotate-6">
            <span className="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-[11px] font-bold uppercase tracking-wider shadow-2xs">
              MADE IN INDIA
            </span>
          </div>

          {/* Floating Sticker Pill: Top Right */}
          <div className="hidden sm:block absolute right-12 top-16 transform rotate-3">
            <span className="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-bold uppercase tracking-wider shadow-2xs">
              0% UNCHECKED PAGES
            </span>
          </div>

          {/* Center Pixel Title Inside Coral Box (Matching Robin screenshot) */}
          <div className="relative max-w-xl mx-auto my-4">
            {/* Hand-drawn arrow pointing to title */}
            <div className="absolute -left-14 bottom-2 hidden md:flex items-center gap-1">
              <span className="px-2.5 py-0.5 rounded-md bg-amber-200 text-amber-900 text-[11px] font-bold font-handwriting shadow-2xs rotate-[-6deg]">
                AI-First OSM
              </span>
              <span className="text-slate-500 text-xs font-handwriting">→</span>
            </div>

            <div className="absolute -right-16 bottom-2 hidden md:flex items-center gap-1">
              <span className="text-slate-500 text-xs font-handwriting">←</span>
              <span className="px-2.5 py-0.5 rounded-md bg-teal-100 text-teal-900 text-[11px] font-bold font-handwriting shadow-2xs rotate-[4deg]">
                For All Boards
              </span>
            </div>

            {/* The Big Coral / Orange Box */}
            <div className="px-6 py-4 sm:px-10 sm:py-6 rounded-2xl border-2 border-orange-400 bg-white/80 shadow-sm relative inline-block min-w-[280px] sm:min-w-[420px] max-w-full">
              <h1 className="font-pixel text-2xl sm:text-4xl text-slate-900 tracking-normal sm:tracking-wide select-none">
                PARIKSHAK
              </h1>
            </div>

            {/* Sub-label under box */}
            <div className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-slate-600">
              <span className="w-2 h-2 rounded-full bg-indigo-600 inline-block animate-pulse" />
              <span>ACTIVE FOR CBSE, RGPV, MPBSE &amp; ALL UNIVERSITIES</span>
            </div>
          </div>

          {/* Big Playful Statement with Emojis */}
          <div className="max-w-xl mx-auto mt-6 space-y-4">
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              We grade handwritten answer sheets that{" "}
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 text-base align-middle mx-1 shadow-2xs">
                🎯
              </span>{" "}
              eliminate 60-day result delays.{" "}
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-pink-100 text-pink-700 text-base align-middle mx-1 shadow-2xs">
                🌸
              </span>
            </p>
          </div>

          {/* Main Action CTAs on Lined Paper */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
            {/* 1. Board Portal (Login & Register) */}
            <div className="flex items-center rounded-2xl bg-amber-300 border-2 border-slate-900 p-1 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition">
              <button
                onClick={openBoardLogin}
                className="px-4 py-2 text-slate-900 hover:bg-amber-400/80 rounded-xl font-black text-xs transition flex items-center gap-2 cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-slate-900" />
                <span>Board Login</span>
              </button>
              <span className="w-px h-5 bg-slate-900/30 mx-0.5" />
              <button
                onClick={openBoardRegister}
                className="px-3 py-2 bg-slate-900 text-amber-300 rounded-xl font-black text-xs transition hover:bg-slate-800 cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Register Board</span>
              </button>
            </div>

            {/* 2. Teacher Portal (Login & Register) */}
            <div className="flex items-center rounded-2xl bg-indigo-600 border-2 border-slate-900 p-1 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition text-white">
              <button
                onClick={openTeacherLogin}
                className="px-4 py-2 hover:bg-indigo-700/80 rounded-xl font-black text-xs transition flex items-center gap-2 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-amber-300" />
                <span>Teacher Login</span>
              </button>
              <span className="w-px h-5 bg-white/30 mx-0.5" />
              <button
                onClick={openTeacherRegister}
                className="px-3 py-2 bg-white text-indigo-950 rounded-xl font-black text-xs transition hover:bg-indigo-50 cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-700" />
                <span>Register Teacher</span>
              </button>
            </div>

            {/* 3. Student Results Portal */}
            <Link
              href="/student-portal"
              className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white font-extrabold text-xs rounded-2xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-2 cursor-pointer"
            >
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Student Result Portal</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
            </Link>
          </div>
        </section>

        {/* ── SECTION: ABOUT PARIKSHAK (OVERVIEW & MISSION) ── */}
        <section id="about-parikshak" className="px-6 sm:px-14 py-10 relative border-t border-slate-200/80">
          {/* Handwritten Margin Scribble */}
          <div className="absolute left-6 top-6">
            <span className="font-handwriting text-lg text-slate-500 transform -rotate-6 block">
              about parikshak!
            </span>
          </div>

          <div className="max-w-xl mx-auto text-center space-y-6">
            {/* Outline "what's up" Badge */}
            <div className="inline-block px-3.5 py-1 rounded-md border-2 border-slate-800 bg-white shadow-2xs">
              <span className="text-xs font-bold font-mono tracking-wider uppercase text-slate-900">
                About Parikshak
              </span>
            </div>

            {/* Casual Handwritten Description (Matching Robin copy style) */}
            <p className="font-handwriting text-lg sm:text-xl text-slate-800 leading-relaxed">
              Parikshak is an AI-first evaluation platform for educational boards that gets a little too excited about making complicated copy checking feel simple. ✨ We care about step-wise derivations, the edge cases and extra sheets everyone forgets, and shipping verified board results that genuinely make student and teacher lives easier. 🎨
            </p>

            {/* Wavy / Colorful Skill Stickers (Exact match to screenshot) */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <span className="px-3.5 py-1.5 rounded-xl bg-amber-400 text-slate-900 font-bold text-xs shadow-2xs flex items-center gap-1.5">
                <span>TrOCR Vision</span>
                <span>✍️</span>
              </span>

              <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500 text-white font-bold text-xs shadow-2xs flex items-center gap-1.5">
                <span>SymPy Step Math</span>
                <span>📐</span>
              </span>

              <span className="px-3.5 py-1.5 rounded-xl bg-pink-500 text-white font-bold text-xs shadow-2xs flex items-center gap-1.5">
                <span>0% Unchecked Pages</span>
                <span>🛡️</span>
              </span>

              <span className="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-2xs flex items-center gap-1.5">
                <span>1-Click Board Publishing</span>
                <span>🚀</span>
              </span>

              <span className="px-3.5 py-1.5 rounded-xl bg-indigo-500 text-white font-bold text-xs shadow-2xs flex items-center gap-1.5">
                <span>Multi-Agent AI</span>
                <span>🤖</span>
              </span>
            </div>
          </div>

          {/* ── TWO TAPED POLAROIDS (Visual Reference Match) ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10 max-w-2xl mx-auto">
            {/* Polaroid 1: Left (Taped at angle) */}
            <div className="p-3 bg-white rounded-xl shadow-lg border border-slate-200 transform -rotate-2 relative max-w-xs mx-auto">
              {/* Blue washi tape at top-left corner */}
              <div className="absolute -top-3 left-4 w-16 h-5 washi-tape-blue rounded-xs transform -rotate-12 z-10" />

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2 text-left">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase">
                  <span>Student Script Q2(a)</span>
                  <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">+4.5 / 5.0m</span>
                </div>
                <div className="font-handwriting text-xs text-slate-800 bg-white p-2 rounded border border-slate-100 space-y-1">
                  <p>F = m * a = 12.5 * 9.8</p>
                  <p className="text-emerald-700 font-bold">F = 122.5 N ✓ [SymPy Verified]</p>
                </div>
                <p className="text-[9px] text-slate-400 font-mono">TrOCR Confidence: 94.2%</p>
              </div>
              <p className="text-center font-handwriting text-xs text-slate-600 mt-2">
                Handwritten booklet parsing • 2026
              </p>
            </div>

            {/* Polaroid 2: Right (Taped at angle) */}
            <div className="p-3 bg-white rounded-xl shadow-lg border border-slate-200 transform rotate-2 relative max-w-xs mx-auto">
              {/* Yellow washi tape at top-right corner */}
              <div className="absolute -top-3 right-4 w-16 h-5 washi-tape-yellow rounded-xs transform rotate-6 z-10" />

              <div className="bg-slate-900 rounded-lg p-3 text-white space-y-2 text-left">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE CHECKING
                  </span>
                  <span>CBSE Class 12</span>
                </div>
                <div className="space-y-1 text-xs">
                  <p className="font-bold text-emerald-400">Physics: 100% Checked</p>
                  <p className="font-bold text-sky-400">Maths: 100% Checked</p>
                  <p className="font-bold text-amber-400">Chemistry: 100% Checked</p>
                </div>
                <p className="text-[9px] text-slate-400">Ready for 1-Click Publishing</p>
              </div>
              <p className="text-center font-handwriting text-xs text-slate-600 mt-2">
                Board evaluation matrix • Live
              </p>
            </div>
          </div>
        </section>

        {/* ── SECTION: WHY PARIKSHAK (COMPARISON & VALUE) ── */}
        <section id="why-parikshak" className="px-6 sm:px-14 py-10 border-t border-slate-200/80 bg-slate-50/60">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-1">
              <span className="font-handwriting text-base text-slate-500">
                Why was it built?
              </span>
              <h2 className="text-2xl font-black text-slate-900">
                The Crisis in Physical Copy Checking vs Parikshak
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {/* Traditional */}
              <div className="p-4 rounded-2xl bg-white border border-red-200 space-y-2.5 shadow-2xs">
                <div className="flex items-center gap-1.5 text-red-600 font-bold uppercase text-[11px]">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Physical Copy Checking</span>
                </div>
                <ul className="space-y-1.5 text-slate-600 text-[11px]">
                  <li>• <strong>45-60 Days Delay:</strong> Students wait in anxiety for results.</li>
                  <li>• <strong>Examiner Fatigue:</strong> Teachers miss extra supplementary pages.</li>
                  <li>• <strong>Summation Slips:</strong> Front page marks addition mistakes.</li>
                  <li>• <strong>Subjective Marking:</strong> No standardized step-wise rubrics.</li>
                </ul>
              </div>

              {/* Parikshak */}
              <div className="p-4 rounded-2xl bg-white border border-emerald-300 space-y-2.5 shadow-2xs">
                <div className="flex items-center gap-1.5 text-emerald-700 font-bold uppercase text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Parikshak AI-OSM Platform</span>
                </div>
                <ul className="space-y-1.5 text-slate-700 text-[11px]">
                  <li>• <strong>72-Hour Turnaround:</strong> Full cohort audited in same week.</li>
                  <li>• <strong>0% Unchecked Pages:</strong> Anomaly Sentinel scans all sheets.</li>
                  <li>• <strong>100% Math Reconciliation:</strong> Obtained + Lost == Max.</li>
                  <li>• <strong>Deterministic SymPy:</strong> Every derivation verified.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION: NEO-BRUTALIST FOLDER TABS ("PROJECT 01, 02, 03" STYLE) ── */}
        <section id="portals" className="mt-8 px-4 sm:px-8 space-y-6">
          {/* ── FOLDER 01: STUDENT RESULTS PORTAL (Deep Blue Tab & Dark Container) ── */}
          <div className="rounded-2xl sm:rounded-3xl bg-slate-900 text-white overflow-hidden shadow-xl border border-slate-800">
            {/* Top Chamfered Tab Header */}
            <div className="flex items-center bg-slate-950 border-b border-white/10">
              <div className="px-6 py-2.5 bg-blue-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 rounded-tr-2xl">
                <span className="w-2 h-2 rounded-full bg-white" />
                <span>PORTAL 01</span>
              </div>
              <div className="px-5 py-2.5 text-slate-400 text-xs font-semibold">
                • STUDENT RESULTS ENGINE
              </div>
            </div>

            {/* Folder Body */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>JUNE 2026 • LIVE PUBLIC SERVER</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  National Student Results Portal
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  From &ldquo;where is my roll number&rdquo; to a cryptographically verified multi-subject statement of marks that students can finally celebrate and download as a verified PDF.
                </p>
                <div className="pt-2">
                  <Link
                    href="/student-portal"
                    className="inline-flex items-center gap-2 text-xs font-bold text-white border-b-2 border-blue-400 pb-1 hover:text-blue-300 transition"
                  >
                    <span>VIEW STUDENT PORTAL</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Taped Mockup Preview with Washi Tape */}
              <div className="relative max-w-sm mx-auto w-full">
                {/* Washi Tape */}
                <div className="absolute -top-3 left-10 w-20 h-5 washi-tape rounded-xs transform -rotate-3 z-10" />
                <div className="bg-slate-800/90 rounded-2xl p-4 border border-white/10 shadow-lg space-y-3">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[10px] font-bold text-slate-300">CBSE Class 12th Marksheet</span>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full">PASS (93.6%)</span>
                  </div>
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-white">Candidate: Aarav Sharma</p>
                    <p className="text-slate-400 text-[11px]">Roll: CBSE12-2026-90412 • DPS R.K. Puram</p>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] pt-1">
                    <div className="bg-white/5 p-1.5 rounded">Physics: <strong>93/100</strong></div>
                    <div className="bg-white/5 p-1.5 rounded">Maths: <strong>96.5/100</strong></div>
                    <div className="bg-white/5 p-1.5 rounded">CS: <strong>94.5/100</strong></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── FOLDER 02: BOARD & UNIVERSITY CONTROLLER (Warm Yellow Tab & Card) ── */}
          <div className="rounded-2xl sm:rounded-3xl bg-amber-400 text-slate-900 overflow-hidden shadow-xl border border-amber-500">
            {/* Top Chamfered Tab Header */}
            <div className="flex items-center bg-amber-500 border-b border-amber-600/30">
              <div className="px-6 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 rounded-tr-2xl">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>PORTAL 02</span>
              </div>
              <div className="px-5 py-2.5 text-slate-900 text-xs font-bold">
                • BOARD &amp; UNIVERSITY CONTROLLER DESK
              </div>
            </div>

            {/* Folder Body */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-slate-900" />
                  <span>MARCH 2026 • RGPV / CBSE / MPBSE CONTROLLER</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Board &amp; University Controller
                </h3>
                <p className="text-xs text-slate-800 leading-relaxed font-medium">
                  Multi-subject progress matrix, examiner quota telemetry, and 1-click consolidated gazette publication when all subjects reach 100% evaluated status.
                </p>
                <div className="pt-2">
                  <Link
                    href="/board-admin"
                    className="inline-flex items-center gap-2 text-xs font-black text-slate-900 border-b-2 border-slate-900 pb-1 hover:text-slate-700 transition"
                  >
                    <span>ENTER BOARD CONTROLLER DESK</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Taped Mockup Preview with Washi Tape */}
              <div className="relative max-w-sm mx-auto w-full">
                {/* Washi Tape */}
                <div className="absolute -top-3 right-10 w-20 h-5 washi-tape-yellow rounded-xs transform rotate-3 z-10" />
                <div className="bg-white rounded-2xl p-4 border border-amber-300 shadow-md space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-[10px] font-bold text-slate-600">Session: CBSE XII 2026</span>
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">5/5 Subjects Checked</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between font-semibold">
                      <span>Physics (042)</span>
                      <span className="text-emerald-700 font-bold">100% Checked</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Mathematics (041)</span>
                      <span className="text-emerald-700 font-bold">100% Checked</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <span className="w-full py-1.5 px-3 bg-slate-900 text-white font-bold text-[10px] rounded-lg block text-center">
                      1-Click Results Published
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── FOLDER 03: TEACHER EVALUATION WORKSPACE (Deep Indigo Tab & Card) ── */}
          <div className="rounded-2xl sm:rounded-3xl bg-indigo-950 text-white overflow-hidden shadow-xl border border-indigo-900">
            {/* Top Chamfered Tab Header */}
            <div className="flex items-center bg-indigo-900 border-b border-indigo-800">
              <div className="px-6 py-2.5 bg-purple-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 rounded-tr-2xl">
                <span className="w-2 h-2 rounded-full bg-white" />
                <span>PORTAL 03</span>
              </div>
              <div className="px-5 py-2.5 text-indigo-200 text-xs font-semibold">
                • TEACHER ON-SCREEN MARKING (OSM)
              </div>
            </div>

            {/* Folder Body */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-300 uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>SUBJECT-WISE COPY CHECKING</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Teacher Evaluation Workspace
                </h3>
                <p className="text-xs text-indigo-200 leading-relaxed">
                  Real booklet PDF viewer on left, AI step rubric suggestions in middle, and consolidated sheet scorecard on right. Section marks and OR choice question detection included.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/teacher-dashboard"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 border-b-2 border-amber-400 pb-1 hover:text-amber-200 transition"
                  >
                    <span>OPEN TEACHER DASHBOARD</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/evaluation"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white/80 border-b border-white/40 pb-1 hover:text-white transition"
                  >
                    <span>DIRECT ON-SCREEN CHECKING</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Taped Mockup Preview with Washi Tape */}
              <div className="relative max-w-sm mx-auto w-full">
                {/* Washi Tape */}
                <div className="absolute -top-3 left-10 w-20 h-5 washi-tape-blue rounded-xs transform -rotate-3 z-10" />
                <div className="bg-indigo-900/90 rounded-2xl p-4 border border-indigo-800 shadow-md space-y-3">
                  <div className="flex items-center justify-between border-b border-indigo-800 pb-2">
                    <span className="text-[10px] font-bold text-indigo-200">Booklet: STU-PHY-8841</span>
                    <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded-full">Score: 23 / 25</span>
                  </div>
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-white">Q1(a) Newton&apos;s 2nd Law</p>
                    <p className="text-indigo-300 text-[11px]">SymPy: Verified • 0 deductions</p>
                  </div>
                  <div className="pt-1">
                    <span className="w-full py-1.5 px-3 bg-emerald-600 text-white font-bold text-[10px] rounded-lg block text-center">
                      Approve &amp; Check Next Sheet →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER ON NOTEBOOK SHEET ── */}
        <footer className="mt-12 pt-6 px-6 sm:px-14 border-t border-slate-300/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900">Parikshak</span>
            <span>• National Examination AI-OSM Infrastructure</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-semibold text-slate-600">
            <button onClick={openBoardLogin} className="hover:text-slate-900 cursor-pointer">
              Board Login
            </button>
            <button onClick={openBoardRegister} className="hover:text-slate-900 cursor-pointer">
              Register Board
            </button>
            <button onClick={openTeacherLogin} className="hover:text-slate-900 cursor-pointer">
              Teacher Login
            </button>
            <button onClick={openTeacherRegister} className="hover:text-slate-900 cursor-pointer">
              Register Teacher
            </button>
            <Link href="/student-portal" className="hover:text-slate-900 font-bold text-amber-700">
              Student Results →
            </Link>
          </div>
        </footer>
      </div>

      {/* Board Auth Modal (Login / Register) */}
      <RegisterBoardModal
        isOpen={isBoardModalOpen}
        onClose={() => setIsBoardModalOpen(false)}
        initialTab={boardModalTab}
      />

      {/* Teacher Auth Modal (Login / Register) */}
      <TeacherAuthModal
        isOpen={isTeacherModalOpen}
        onClose={() => setIsTeacherModalOpen(false)}
        initialTab={teacherModalTab}
      />
    </div>
  );
}
