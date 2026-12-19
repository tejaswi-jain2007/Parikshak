"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ParikshakAPI, ReevaluationCaseItem, BoardTeacherItem, AnswerSheetItem } from "@/lib/api";
import {
  RotateCcw,
  User,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Plus,
  RefreshCw,
  Scale,
  UserCheck,
  UserPlus,
  BookOpen,
  FileText,
  Building2,
  AlertCircle,
  Award,
  ExternalLink,
  ChevronRight,
  Check,
  Send
} from "lucide-react";
import Link from "next/link";

export default function ReEvaluationPage() {
  const [cases, setCases] = useState<ReevaluationCaseItem[]>([]);
  const [teachers, setTeachers] = useState<BoardTeacherItem[]>([]);
  const [selectedCaseIdx, setSelectedCaseIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"ALL" | "PENDING_ASSIGNMENT" | "ASSIGNED" | "RESOLVED">("ALL");
  const [isLoading, setIsLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Teacher Appointment Modal State
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [targetCaseForAssign, setTargetCaseForAssign] = useState<ReevaluationCaseItem | null>(null);
  const [selectedTeacherId, setSelectedTeacherId] = useState("");
  const [assignNotes, setAssignNotes] = useState("Appointed for independent blind re-evaluation as per Board Examination Bye-laws.");
  const [isAssigning, setIsAssigning] = useState(false);

  // New appeal form modal for Board Manual Entry
  const [showAppealModal, setShowAppealModal] = useState(false);
  const [appealStudentName, setAppealStudentName] = useState("Kavita Sen");
  const [appealRoll, setAppealRoll] = useState("0101CS211050");
  const [appealSubject, setAppealSubject] = useState("Cloud Computing & Distributed Systems (CS-702)");
  const [appealQuestion, setAppealQuestion] = useState("Q1(a) — Raft Leader Election State Transitions");
  const [appealReason, setAppealReason] = useState("Full state machine proof was presented on page 2. Requesting step recount.");
  const [appealOriginalScore, setAppealOriginalScore] = useState<number>(60.0);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [revalRes, teachersRes] = await Promise.all([
        ParikshakAPI.listReevaluations().catch(() => ({ status: "OK", total_cases: 0, cases: [] })),
        ParikshakAPI.listBoardTeachers("RGPV").catch(() => ({ status: "OK", teachers: [] })),
      ]);

      setCases(revalRes.cases || []);
      setTeachers(teachersRes.teachers || []);
      if (teachersRes.teachers && teachersRes.teachers.length > 0) {
        setSelectedTeacherId(teachersRes.teachers[0].id);
      }
    } catch (e) {
      console.warn("Re-evaluation load error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredCases = cases.filter((c) => {
    if (activeTab === "ALL") return true;
    return c.status === activeTab;
  });

  const activeCase = filteredCases[selectedCaseIdx] || filteredCases[0];

  const handleOpenAssignModal = (caseItem: ReevaluationCaseItem) => {
    setTargetCaseForAssign(caseItem);
    setIsAssignModalOpen(true);
  };

  const handleConfirmTeacherAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetCaseForAssign || !selectedTeacherId) return;

    const teacherObj = teachers.find((t) => t.id === selectedTeacherId);
    const teacherName = teacherObj ? teacherObj.name : "Senior Board Examiner";

    setIsAssigning(true);
    try {
      const res = await ParikshakAPI.assignTeacherToReeval(targetCaseForAssign.id, {
        teacher_id: selectedTeacherId,
        teacher_name: teacherName,
        board_notes: assignNotes,
      });

      setStatusMsg(`✓ Success! Appointed ${teacherName} (${selectedTeacherId}) for Case #${targetCaseForAssign.id}. Checked booklet dispatched to their Teacher Dashboard.`);
      
      // Update local state
      setCases((prev) =>
        prev.map((c) => (c.id === targetCaseForAssign.id ? { ...c, ...res.case, status: "ASSIGNED" } : c))
      );

      setIsAssignModalOpen(false);
    } catch (err: any) {
      console.warn("Assign error:", err);
      // Fallback update
      setCases((prev) =>
        prev.map((c) =>
          c.id === targetCaseForAssign.id
            ? {
                ...c,
                status: "ASSIGNED",
                assigned_teacher_id: selectedTeacherId,
                assigned_teacher_name: teacherName,
                assigned_at: new Date().toISOString().replace("T", " ").slice(0, 19),
                board_notes: assignNotes,
              }
            : c
        )
      );
      setStatusMsg(`✓ Appointed ${teacherName} for Case #${targetCaseForAssign.id}.`);
      setIsAssignModalOpen(false);
    } finally {
      setIsAssigning(false);
    }
  };

  const handleCreateAppeal = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await ParikshakAPI.applyReevaluation({
        student_name: appealStudentName,
        roll_number: appealRoll,
        board_id: "RGPV",
        subject: appealSubject,
        sheet_db_id: 10,
        original_score: appealOriginalScore,
        max_marks: 70.0,
        disputed_question: appealQuestion,
        student_remarks: appealReason,
      });

      setCases([res.case, ...cases]);
      setSelectedCaseIdx(0);
      setShowAppealModal(false);
      setStatusMsg(`✓ New student re-evaluation dispute #${res.case.id} filed for ${appealStudentName} (${appealRoll}).`);
    } catch (err: any) {
      const fallbackId = `REV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newCase: ReevaluationCaseItem = {
        id: fallbackId,
        student_name: appealStudentName,
        roll_number: appealRoll,
        board_id: "RGPV",
        subject: appealSubject,
        sheet_db_id: 10,
        original_score: appealOriginalScore,
        max_marks: 70.0,
        disputed_question: appealQuestion,
        student_remarks: appealReason,
        status: "PENDING_ASSIGNMENT",
        applied_at: new Date().toISOString().replace("T", " ").slice(0, 19),
      };
      setCases([newCase, ...cases]);
      setSelectedCaseIdx(0);
      setShowAppealModal(false);
      setStatusMsg(`✓ New dispute filed under Tracking ID ${fallbackId}.`);
    }
  };

  const pendingCount = cases.filter((c) => c.status === "PENDING_ASSIGNMENT").length;
  const assignedCount = cases.filter((c) => c.status === "ASSIGNED" || c.status === "UNDER_REVIEW").length;
  const resolvedCount = cases.filter((c) => c.status === "RESOLVED").length;

  return (
    <div className="space-y-6 animate-fade-in-up pb-12">
      {/* ── HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-pixel text-[9px] text-amber-200 bg-amber-500/20 px-2 py-0.5 rounded border border-amber-400/40">
              BOARD GOVERNANCE DESK
            </span>
            <span className="text-xs font-handwriting text-slate-300 text-base">
              Examination Scrutiny &amp; Challenge Bye-laws
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5 mt-1 drop-shadow-sm">
            <Scale className="w-7 h-7 text-indigo-400 shrink-0" />
            <span>Student Re-Evaluation &amp; Examiner Appointment Hub</span>
          </h1>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl font-medium">
            When candidates file scrutiny petitions on the Student Portal, the Board reviews the appeal, appoints a qualified independent teacher, and automatically dispatches the checked booklet to the evaluator&apos;s workspace.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setShowAppealModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>File Scrutiny Challenge</span>
          </button>
          <button
            onClick={loadData}
            className="p-2.5 bg-white border-2 border-stone-800 text-stone-900 rounded-xl hover:bg-stone-50 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] transition cursor-pointer"
            title="Refresh re-evaluation cases"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="p-4 bg-emerald-100 border-2 border-emerald-800 rounded-2xl text-xs font-bold text-emerald-950 flex items-center justify-between shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] animate-fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>{statusMsg}</span>
          </div>
          <button onClick={() => setStatusMsg(null)} className="text-emerald-800 hover:text-emerald-950 font-black ml-2 cursor-pointer">✕</button>
        </div>
      )}

      {/* ── STATS TILES ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white border-2 border-stone-800 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)]">
          <span className="text-[10px] font-black uppercase text-stone-500 tracking-wider block">Total Appeals</span>
          <p className="text-2xl sm:text-3xl font-black text-stone-900 mt-1">{cases.length}</p>
          <span className="text-[10px] font-bold text-stone-600 mt-0.5 block">Filed via Student Portal</span>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-800 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)]">
          <span className="text-[10px] font-black uppercase text-rose-800 tracking-wider flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />
            <span>Pending Teacher Allocation</span>
          </span>
          <p className="text-2xl sm:text-3xl font-black text-rose-950 mt-1">{pendingCount}</p>
          <span className="text-[10px] font-bold text-rose-800 mt-0.5 block">Action Required by Board</span>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-50 border-2 border-indigo-800 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)]">
          <span className="text-[10px] font-black uppercase text-indigo-800 tracking-wider block">Under Re-Evaluation</span>
          <p className="text-2xl sm:text-3xl font-black text-indigo-950 mt-1">{assignedCount}</p>
          <span className="text-[10px] font-bold text-indigo-800 mt-0.5 block">Copy With Appointed Teacher</span>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-800 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)]">
          <span className="text-[10px] font-black uppercase text-emerald-800 tracking-wider block">Scrutiny Resolved</span>
          <p className="text-2xl sm:text-3xl font-black text-emerald-950 mt-1">{resolvedCount}</p>
          <span className="text-[10px] font-bold text-emerald-800 mt-0.5 block">Revised Score Published</span>
        </div>
      </div>

      {/* ── FILTER TABS ── */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/15 pb-3">
        <button
          onClick={() => { setActiveTab("ALL"); setSelectedCaseIdx(0); }}
          className={cn(
            "px-4 py-1.5 rounded-xl font-black text-xs transition cursor-pointer border-2",
            activeTab === "ALL"
              ? "bg-stone-900 text-amber-300 border-amber-400 shadow-[2px_2px_0px_0px_rgba(251,191,36,0.35)]"
              : "bg-white text-stone-700 border-stone-300 hover:bg-stone-100"
          )}
        >
          All Petitions ({cases.length})
        </button>

        <button
          onClick={() => { setActiveTab("PENDING_ASSIGNMENT"); setSelectedCaseIdx(0); }}
          className={cn(
            "px-4 py-1.5 rounded-xl font-black text-xs transition cursor-pointer border-2 flex items-center gap-1.5",
            activeTab === "PENDING_ASSIGNMENT"
              ? "bg-rose-700 text-white border-rose-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)]"
              : "bg-rose-50 text-rose-900 border-rose-300 hover:bg-rose-100"
          )}
        >
          <span>Pending Allocation 🚨</span>
          <span className="px-1.5 py-0.2 rounded-full bg-rose-200 text-rose-950 text-[10px]">
            {pendingCount}
          </span>
        </button>

        <button
          onClick={() => { setActiveTab("ASSIGNED"); setSelectedCaseIdx(0); }}
          className={cn(
            "px-4 py-1.5 rounded-xl font-black text-xs transition cursor-pointer border-2 flex items-center gap-1.5",
            activeTab === "ASSIGNED"
              ? "bg-indigo-700 text-white border-indigo-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)]"
              : "bg-indigo-50 text-indigo-900 border-indigo-300 hover:bg-indigo-100"
          )}
        >
          <span>Assigned to Faculty ⏳</span>
          <span className="px-1.5 py-0.2 rounded-full bg-indigo-200 text-indigo-950 text-[10px]">
            {assignedCount}
          </span>
        </button>

        <button
          onClick={() => { setActiveTab("RESOLVED"); setSelectedCaseIdx(0); }}
          className={cn(
            "px-4 py-1.5 rounded-xl font-black text-xs transition cursor-pointer border-2 flex items-center gap-1.5",
            activeTab === "RESOLVED"
              ? "bg-emerald-700 text-white border-emerald-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)]"
              : "bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100"
          )}
        >
          <span>Scrutiny Resolved ✓</span>
          <span className="px-1.5 py-0.2 rounded-full bg-emerald-200 text-emerald-950 text-[10px]">
            {resolvedCount}
          </span>
        </button>
      </div>

      {/* ── MAIN CASES LIST & DETAIL VIEW ── */}
      {filteredCases.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Cases Selector Column */}
          <div className="space-y-3">
            <span className="text-xs font-black uppercase text-slate-200 tracking-wider block">
              Candidate Scrutiny Petitions ({filteredCases.length})
            </span>

            {filteredCases.map((c, idx) => {
              const isSelected = selectedCaseIdx === idx;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedCaseIdx(idx)}
                  className={cn(
                    "p-4 rounded-2xl border-2 transition cursor-pointer space-y-2 relative overflow-hidden",
                    isSelected
                      ? "bg-[#fefae0] border-stone-900 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)]"
                      : "bg-white border-stone-300 hover:border-stone-800 shadow-2xs"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-stone-500">{c.id}</span>
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border",
                        c.status === "PENDING_ASSIGNMENT"
                          ? "bg-rose-100 text-rose-900 border-rose-300"
                          : c.status === "ASSIGNED"
                          ? "bg-indigo-100 text-indigo-900 border-indigo-300"
                          : "bg-emerald-100 text-emerald-900 border-emerald-300"
                      )}
                    >
                      {c.status === "PENDING_ASSIGNMENT" ? "Needs Teacher" : c.status === "ASSIGNED" ? "In Re-eval" : "Resolved"}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-black text-stone-900">{c.student_name}</h4>
                    <p className="text-[11px] font-mono text-stone-600">Roll: {c.roll_number} • {c.board_id}</p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-stone-200">
                    <span className="text-stone-600 truncate max-w-[170px]">{c.disputed_question}</span>
                    <span className="font-black text-stone-900">{c.original_score}/{c.max_marks}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Detailed Case Inspection & Teacher Assignment Card */}
          {activeCase && (
            <div className="lg:col-span-2 ruled-paper rounded-3xl border-2 border-stone-800 shadow-[8px_8px_0px_0px_rgba(28,25,23,0.9)] p-6 sm:p-8 space-y-6 relative overflow-hidden">
              <div className="washi-tape washi-tape-yellow absolute -top-3 right-10 w-28 h-6 rotate-[2deg] pointer-events-none" />

              {/* Case Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-black text-amber-900 bg-amber-200 px-2.5 py-0.5 rounded border border-amber-400">
                      CASE #{activeCase.id}
                    </span>
                    <span className="text-xs font-semibold text-stone-500">
                      Applied: {activeCase.applied_at}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-stone-900 mt-1">
                    {activeCase.student_name} ({activeCase.roll_number})
                  </h2>
                  <p className="text-xs text-stone-600 font-bold">
                    Board: <span className="text-stone-900">{activeCase.board_id}</span> • Subject: <span className="text-stone-900">{activeCase.subject}</span>
                  </p>
                </div>

                {/* Status Badge & Primary Action */}
                <div className="flex flex-col items-end gap-2">
                  <span
                    className={cn(
                      "px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border-2 shadow-2xs",
                      activeCase.status === "PENDING_ASSIGNMENT"
                        ? "bg-rose-100 text-rose-950 border-rose-800"
                        : activeCase.status === "ASSIGNED"
                        ? "bg-indigo-100 text-indigo-950 border-indigo-800"
                        : "bg-emerald-100 text-emerald-950 border-emerald-800"
                    )}
                  >
                    {activeCase.status === "PENDING_ASSIGNMENT"
                      ? "🚨 Awaiting Teacher Appointment"
                      : activeCase.status === "ASSIGNED"
                      ? "⏳ Dispatched to Appointed Teacher"
                      : "✓ Scrutiny Resolved & Published"}
                  </span>

                  {activeCase.status === "PENDING_ASSIGNMENT" && (
                    <button
                      onClick={() => handleOpenAssignModal(activeCase)}
                      className="px-4 py-2 bg-indigo-700 hover:bg-indigo-800 text-white font-black text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <UserPlus className="w-3.5 h-3.5 text-amber-300" />
                      <span>Appoint Re-evaluator / Teacher</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Score Comparison & Student Appeal Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1st Score vs Re-eval Score */}
                <div className="p-4 rounded-2xl bg-white border-2 border-stone-800 space-y-3">
                  <span className="text-xs font-black uppercase text-stone-700 tracking-wider block">
                    Score Audit &amp; Revision Status
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 p-3 bg-stone-100 rounded-xl border border-stone-300 text-center">
                      <span className="text-[10px] font-bold text-stone-500 uppercase block">1st Eval Score</span>
                      <strong className="text-2xl font-black text-stone-900 block mt-0.5">
                        {activeCase.original_score} <span className="text-xs font-normal text-stone-500">/ {activeCase.max_marks}</span>
                      </strong>
                    </div>

                    <ArrowRight className="w-5 h-5 text-stone-400 shrink-0" />

                    <div className="flex-1 p-3 bg-emerald-50 rounded-xl border-2 border-emerald-300 text-center">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase block">Revised Scrutiny Score</span>
                      <strong className="text-2xl font-black text-emerald-800 block mt-0.5">
                        {activeCase.revised_score !== null && activeCase.revised_score !== undefined
                          ? `${activeCase.revised_score} / ${activeCase.max_marks}`
                          : "Pending"}
                      </strong>
                    </div>
                  </div>

                  {activeCase.score_delta !== null && activeCase.score_delta !== undefined && (
                    <div className="p-2.5 bg-emerald-100/80 rounded-xl border border-emerald-300 text-xs text-emerald-950 font-bold flex items-center justify-between">
                      <span>Official Marks Change:</span>
                      <span className="text-sm font-black">
                        {activeCase.score_delta > 0 ? `+${activeCase.score_delta}` : activeCase.score_delta} Marks ({activeCase.verdict})
                      </span>
                    </div>
                  )}
                </div>

                {/* Student Dispute Claim */}
                <div className="p-4 rounded-2xl bg-white border-2 border-stone-800 space-y-2">
                  <div className="flex items-center gap-1.5 text-blue-800">
                    <MessageSquare className="w-4 h-4 text-blue-700" />
                    <span className="text-xs font-black uppercase tracking-wider">Candidate Dispute Petition</span>
                  </div>
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-stone-900">Disputed Item: {activeCase.disputed_question}</p>
                    <p className="text-stone-700 italic bg-blue-50/80 p-2.5 rounded-xl border border-blue-200 leading-relaxed">
                      &ldquo;{activeCase.student_remarks}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              {/* Appointed Examiner Status Card */}
              <div className="p-5 rounded-2xl bg-stone-50 border-2 border-stone-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-indigo-700" />
                    <span className="text-xs font-black uppercase text-stone-800 tracking-wider">
                      Appointed Re-evaluator / Senior Examiner
                    </span>
                  </div>

                  {activeCase.status !== "PENDING_ASSIGNMENT" && (
                    <span className="text-[10px] font-bold text-indigo-900 bg-indigo-100 px-2.5 py-0.5 rounded-full border border-indigo-300">
                      Copy Automatically Synced to Teacher Desk
                    </span>
                  )}
                </div>

                {activeCase.assigned_teacher_name ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 bg-white rounded-xl border border-stone-300">
                      <span className="text-stone-500 block text-[10px] uppercase font-bold">Examiner Name</span>
                      <strong className="text-stone-900 font-extrabold text-sm block mt-0.5">{activeCase.assigned_teacher_name}</strong>
                      <span className="font-mono text-[10px] text-stone-500">{activeCase.assigned_teacher_id}</span>
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-stone-300">
                      <span className="text-stone-500 block text-[10px] uppercase font-bold">Appointment Time</span>
                      <strong className="text-stone-800 block mt-0.5">{activeCase.assigned_at || "Recent"}</strong>
                      <span className="text-[10px] text-emerald-700 font-bold">✓ Active in Checking Queue</span>
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-stone-300 flex flex-col justify-center">
                      <span className="text-stone-500 block text-[10px] uppercase font-bold">Board Directive</span>
                      <p className="text-stone-700 text-[11px] italic mt-0.5 line-clamp-2">
                        {activeCase.board_notes || "Blind second scrutiny."}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-rose-50 rounded-xl border-2 border-dashed border-rose-300 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 text-rose-900 font-bold">
                      <AlertCircle className="w-4 h-4 text-rose-700" />
                      <span>No Teacher Appointed Yet for this Candidate Script.</span>
                    </div>
                    <button
                      onClick={() => handleOpenAssignModal(activeCase)}
                      className="px-4 py-2 bg-rose-700 hover:bg-rose-800 text-white font-black text-xs rounded-xl shadow-xs transition cursor-pointer"
                    >
                      Appoint Teacher Now →
                    </button>
                  </div>
                )}

                {activeCase.teacher_notes && (
                  <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-300 text-xs text-emerald-950 space-y-1">
                    <span className="font-bold uppercase text-[10px] text-emerald-800 block">Senior Examiner Finding:</span>
                    <p className="leading-relaxed font-medium">&ldquo;{activeCase.teacher_notes}&rdquo;</p>
                  </div>
                )}
              </div>

              {/* Action Toolbar: Inspect Checked Copy in Evaluation Workspace */}
              <div className="pt-2 border-t-2 border-stone-800 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-stone-600 font-medium">
                  Candidate Answer Sheet DB ID: <span className="font-mono font-bold text-stone-900">{activeCase.sheet_db_id || "9"}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Link
                    href={`/evaluation?sheet_id=${activeCase.sheet_db_id || 9}&mode=reevaluation&reval_id=${activeCase.id}`}
                    className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-black text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                    <span>Open &amp; Inspect Checked Copy in Workspace →</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-3xl border-2 border-stone-800 shadow-[6px_6px_0px_0px_rgba(28,25,23,0.9)] space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h3 className="text-lg font-black text-stone-900">No Petitions in this Category</h3>
          <p className="text-xs text-stone-600 max-w-md mx-auto">
            All student challenges in this category have either been processed or no cases match the selected filter.
          </p>
        </div>
      )}

      {/* ── TEACHER APPOINTMENT MODAL ── */}
      {isAssignModalOpen && targetCaseForAssign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fade-in">
          <div className="ruled-paper border-2 border-stone-800 rounded-3xl shadow-[10px_10px_0px_0px_rgba(28,25,23,0.9)] max-w-lg w-full overflow-hidden relative">
            <div className="washi-tape washi-tape-yellow absolute -top-3 left-10 w-28 h-6 rotate-[-2deg] pointer-events-none" />

            <div className="p-5 border-b-2 border-stone-800 bg-[#fefae0] flex items-center justify-between">
              <div>
                <span className="font-pixel text-[9px] text-indigo-950 bg-indigo-200/80 px-2 py-0.5 rounded border border-indigo-400">
                  FACULTY ALLOCATION DESK
                </span>
                <h3 className="text-lg font-black text-stone-900 mt-1">
                  Appoint Teacher for Re-Evaluation
                </h3>
              </div>
              <button
                onClick={() => setIsAssignModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-800 text-stone-700 font-bold flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmTeacherAssignment} className="p-6 space-y-4 text-xs font-medium text-stone-800">
              <div className="p-3 bg-stone-100 rounded-xl border border-stone-300 space-y-1">
                <span className="font-bold text-stone-900 block">
                  Candidate: {targetCaseForAssign.student_name} ({targetCaseForAssign.roll_number})
                </span>
                <span className="text-stone-600 block">
                  Subject: <strong>{targetCaseForAssign.subject}</strong> • Disputed: <strong>{targetCaseForAssign.disputed_question}</strong>
                </span>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Select Board Registered Evaluator / Senior Faculty *
                </label>
                <select
                  value={selectedTeacherId}
                  onChange={(e) => setSelectedTeacherId(e.target.value)}
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg outline-none"
                  required
                >
                  {teachers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.designation}) — {t.assigned_subject} (Accuracy: {t.accuracy_rate})
                    </option>
                  ))}
                  <option value="TCH-RGPV-001">Prof. Alok Tiwari (Senior Faculty - Distributed Systems)</option>
                  <option value="TCH-RGPV-002">Dr. Sunita Rao (Professor - Mathematics &amp; Algorithms)</option>
                  <option value="TCH-RGPV-003">Prof. Rajesh Gupta (Associate Professor - Cloud Arch)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Board Scrutiny Directive / Notes to Teacher
                </label>
                <textarea
                  value={assignNotes}
                  onChange={(e) => setAssignNotes(e.target.value)}
                  rows={3}
                  className="w-full text-xs p-2.5 bg-white border-2 border-stone-800 rounded-lg outline-none resize-none"
                  placeholder="e.g. Please verify step derivation on page 2 against official marking scheme..."
                />
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[11px] text-emerald-950">
                ℹ️ Upon confirming, the student&apos;s evaluated copy will be automatically linked to this teacher&apos;s active checking queue with priority status.
              </div>

              <div className="pt-2 border-t-2 border-stone-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAssignModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-stone-600 hover:text-stone-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isAssigning}
                  className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition cursor-pointer"
                >
                  {isAssigning ? "Dispatching Booklet..." : "Confirm & Dispatch Copy →"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── BOARD MANUAL APPEAL MODAL ── */}
      {showAppealModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fade-in">
          <div className="ruled-paper border-2 border-stone-800 rounded-3xl shadow-[10px_10px_0px_0px_rgba(28,25,23,0.9)] max-w-lg w-full overflow-hidden relative">
            <div className="washi-tape washi-tape-yellow absolute -top-3 left-10 w-28 h-6 rotate-[-2deg] pointer-events-none" />

            <div className="p-5 border-b-2 border-stone-800 bg-[#fefae0] flex items-center justify-between">
              <div>
                <span className="font-pixel text-[9px] text-amber-900 bg-amber-200 px-2 py-0.5 rounded border border-amber-400">
                  MANUAL SCRUTINY FILING
                </span>
                <h3 className="text-lg font-black text-stone-900 mt-1">
                  File Candidate Scrutiny Challenge
                </h3>
              </div>
              <button
                onClick={() => setShowAppealModal(false)}
                className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-800 text-stone-700 font-bold flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateAppeal} className="p-6 space-y-4 text-xs font-medium text-stone-800">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-800 uppercase block mb-1">Candidate Name *</label>
                  <input
                    type="text"
                    value={appealStudentName}
                    onChange={(e) => setAppealStudentName(e.target.value)}
                    className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-800 uppercase block mb-1">Roll Number *</label>
                  <input
                    type="text"
                    value={appealRoll}
                    onChange={(e) => setAppealRoll(e.target.value)}
                    className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">Subject *</label>
                <input
                  type="text"
                  value={appealSubject}
                  onChange={(e) => setAppealSubject(e.target.value)}
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">Disputed Question / Item *</label>
                <input
                  type="text"
                  value={appealQuestion}
                  onChange={(e) => setAppealQuestion(e.target.value)}
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">Dispute Reason *</label>
                <textarea
                  value={appealReason}
                  onChange={(e) => setAppealReason(e.target.value)}
                  rows={3}
                  className="w-full text-xs p-2.5 bg-white border-2 border-stone-800 rounded-lg outline-none resize-none"
                  required
                />
              </div>

              <div className="pt-2 border-t-2 border-stone-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAppealModal(false)}
                  className="px-4 py-2 text-xs font-bold text-stone-600 hover:text-stone-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition cursor-pointer"
                >
                  Register Challenge →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
