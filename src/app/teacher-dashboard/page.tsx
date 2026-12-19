"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuthRole } from "@/context/AuthRoleContext";
import { ParikshakAPI, AnswerSheetItem, BoardItem, ReevaluationCaseItem } from "@/lib/api";
import FeedAnswerSheetModal from "@/components/modals/FeedAnswerSheetModal";
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Clock,
  Award,
  Zap,
  ArrowRight,
  TrendingUp,
  FileText,
  Building2,
  Calendar,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  RotateCcw,
  ListOrdered,
  PlusCircle,
  Check,
  Loader2,
  Scale
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function TeacherDashboardPage() {
  const { session, openLoginModal } = useAuthRole();
  const [sheets, setSheets] = useState<AnswerSheetItem[]>([]);
  const [boards, setBoards] = useState<BoardItem[]>([]);
  const [reevaluations, setReevaluations] = useState<ReevaluationCaseItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFeedModalOpen, setIsFeedModalOpen] = useState(false);
  const [quickFeedStatus, setQuickFeedStatus] = useState<string | null>(null);
  const [isQuickFeedingId, setIsQuickFeedingId] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      ParikshakAPI.listAnswerSheets().catch(() => []),
      ParikshakAPI.listBoards().catch(() => ({ status: "OK", boards: [] })),
      ParikshakAPI.listReevaluations().catch(() => ({ status: "OK", total_cases: 0, cases: [] })),
    ])
      .then(([sheetsRes, boardsRes, revalRes]) => {
        setSheets(sheetsRes);
        setBoards(boardsRes.boards);
        setReevaluations(revalRes.cases || []);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleDirectQuickFeed = async (candidateId: string, candidateName: string) => {
    setIsQuickFeedingId(candidateId);
    setQuickFeedStatus(null);
    try {
      const res = await ParikshakAPI.feedHandwrittenSample(candidateId);
      const newSheetItem: AnswerSheetItem = {
        id: `SHEET-${String(res.db_id || res.sheet_id || 99).padStart(4, "0")}`,
        db_id: res.db_id || res.sheet_id,
        student_id: res.student_id,
        file_name: res.file_name,
        pdf_url: res.pdf_url,
        score: res.score || 62.0,
        max_score: res.max_score || 70.0,
        status: "QUEUED",
        confidence: 95.0,
        created_at: new Date().toISOString().replace("T", " ").slice(0, 16)
      };

      setSheets((prev) => {
        const exists = prev.some((s) => s.student_id === newSheetItem.student_id);
        if (exists) return prev;
        return [...prev, newSheetItem];
      });

      setQuickFeedStatus(`✓ Candidate ${candidateName} (${candidateId}) authentic handwritten booklet fed successfully!`);
      setTimeout(() => setQuickFeedStatus(null), 6000);
    } catch (err: any) {
      setQuickFeedStatus(`Notice: ${err.message || "Failed to feed script."}`);
    } finally {
      setIsQuickFeedingId(null);
    }
  };

  const quickCandidates = [
    { id: "0101CS211050", name: "Kavita Sen", grade: "A Grade", topic: "Raft Invariants & CAP Proof" },
    { id: "0101CS211051", name: "Deepak Verma", grade: "B+ Grade", topic: "PACELC & Type-1 Hypervisors" },
    { id: "0101CS211052", name: "Ananya Mishra", grade: "A+ Grade", topic: "MapReduce Flow & DataNodes" },
    { id: "0101CS211053", name: "Rajesh Kumar", grade: "A Grade", topic: "Kubernetes Cluster & etcd" },
  ];

  const teacherName = session.userName || "Prof. Alok Tiwari";
  const boardId = session.boardId || (boards.length > 0 ? boards[0].short_name : "RGPV");
  const assignedSubject = session.assignedSubject || "Cloud Computing & Distributed Systems (CS-702)";
  const assignedClass = session.assignedClass || "B.Tech CSE - Sem 7";

  const totalAssigned = Math.max(sheets.length, 5);
  const approvedCount = sheets.filter((s) => s.status === "APPROVED" || s.status === "approved").length;
  const pendingCount = totalAssigned - approvedCount;
  const progressPct = Math.round((approvedCount / totalAssigned) * 100);
  const honorariumRate = 25; // Rs 25 per script
  const totalEarned = approvedCount * honorariumRate;

  // Next pending sheet to grade
  const nextPendingIdx = sheets.findIndex((s) => s.status !== "APPROVED");
  const nextPendingSheet = nextPendingIdx >= 0 ? sheets[nextPendingIdx] : sheets[0];

  return (
    <div className="desk-mat min-h-screen text-stone-900 font-sans antialiased selection:bg-amber-300 selection:text-stone-900 p-3 sm:p-6 lg:p-10 relative overflow-x-hidden">
      {/* ── Ruled Notebook Sheet Container ── */}
      <div className="max-w-7xl mx-auto ruled-paper border-2 border-stone-800 rounded-3xl shadow-[10px_10px_0px_0px_rgba(28,25,23,0.9)] p-6 sm:p-10 relative">
        {/* Washi Tape Corner Accents */}
        <div className="washi-tape washi-tape-yellow absolute -top-3.5 left-12 w-32 h-6 rotate-[-2deg] pointer-events-none" />
        <div className="washi-tape washi-tape-blue absolute -top-3.5 right-16 w-28 h-6 rotate-[3deg] pointer-events-none" />

        {/* ── TOP HEADER ── */}
        <header className="border-b-2 border-stone-800 pb-6 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-stone-900 text-amber-300 border-2 border-stone-900 flex items-center justify-center font-black text-xl shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)]">
              <GraduationCap className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[10px] text-indigo-950 bg-indigo-200/80 px-2 py-0.5 rounded border border-indigo-400">
                  TEACHER EVALUATION HUB
                </span>
                <span className="text-xs font-handwriting text-stone-600 text-base">
                  Official Examiner Portal
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
                {teacherName}&apos;s Evaluation Desk
              </h1>
              <p className="text-xs text-stone-600 font-medium mt-0.5">
                Appointed Evaluator • <span className="font-bold text-stone-900">{boardId}</span> • Subject:{" "}
                <span className="font-bold text-stone-900">{assignedSubject}</span> ({assignedClass})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsFeedModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-2 cursor-pointer"
              title="Feed candidate handwritten answer booklet into evaluation queue"
            >
              <Zap className="w-4 h-4 text-stone-950 fill-stone-950" />
              <span>Quick Feed Answer Sheet</span>
            </button>

            <button
              onClick={openLoginModal}
              className="px-3.5 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 border-2 border-stone-800 text-stone-900 text-xs font-bold transition flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]"
            >
              <RotateCcw className="w-3.5 h-3.5 text-stone-700" />
              <span>Switch Persona</span>
            </button>

            <Link
              href="/evaluation"
              className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black border-2 border-stone-950 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-emerald-200" />
              <span>Open Checking Workspace</span>
              <ArrowRight className="w-4 h-4 text-emerald-200" />
            </Link>
          </div>
        </header>

        {/* ── PRIMARY BANNER: RESUME GRADING NEXT COPY ── */}
        <div className="p-6 rounded-2xl bg-[#fefae0] border-2 border-stone-800 shadow-[6px_6px_0px_0px_rgba(28,25,23,0.9)] mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative">
          <div className="washi-tape washi-tape-yellow absolute -top-3 right-8 w-24 h-5 rotate-[2deg] pointer-events-none" />

          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-pixel text-[9px] text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded border border-amber-400">
                ACTIVE EVALUATION BUNDLE (PENDING COURSE SUBJECT)
              </span>
              <span className="text-xs font-handwriting text-stone-600 text-base">
                Bundle ID: BND-RGPV-2026-CS702-01 • RGPV Bhopal
              </span>
            </div>
            <h2 className="text-xl font-black text-stone-900">
              Ready to Grade Next Script:{" "}
              <span className="font-mono text-emerald-800 underline">
                {nextPendingSheet ? nextPendingSheet.student_id : "0101CS211045"}
              </span>
            </h2>
            <p className="text-xs text-stone-700 leading-relaxed font-medium">
              OCR preprocessing, MapReduce architecture checks, and CAP Theorem/Raft Consensus rubrics are pre-compiled. Inspect handwritten pages and approve scores.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="http://127.0.0.1:8000/api/v1/exams/question-paper/pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-4 py-3 bg-white hover:bg-stone-100 text-stone-900 font-bold text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-indigo-700" />
              <span>View Official QP (CS-702)</span>
            </a>

            <Link
              href="/evaluation"
              className="w-full sm:w-auto px-6 py-3 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-sm rounded-xl border-2 border-stone-900 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center justify-center gap-2.5"
            >
              <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>Grade Next Booklet</span>
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </Link>
          </div>
        </div>

        {/* ── PRIORITY: BOARD-ASSIGNED RE-EVALUATION SCRUTINY COPIES ── */}
        {reevaluations.filter(r => r.status === "ASSIGNED" || r.status === "UNDER_REVIEW").length > 0 && (
          <div className="p-6 rounded-3xl bg-amber-50 border-2 border-stone-800 shadow-[6px_6px_0px_0px_rgba(28,25,23,0.9)] mb-8 space-y-4 relative overflow-hidden animate-fade-in">
            <div className="washi-tape washi-tape-yellow absolute -top-3 left-10 w-32 h-6 rotate-[-2deg] pointer-events-none" />

            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-stone-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-400 border-2 border-stone-900 flex items-center justify-center font-black text-stone-900">
                  <Scale className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-pixel text-[9px] text-rose-950 bg-rose-200 px-2 py-0.5 rounded border border-rose-400">
                      PRIORITY DISPATCH
                    </span>
                    <span className="text-xs font-handwriting text-stone-600">
                      Action Required: Board Appointed Scrutiny
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-stone-900">
                    Board-Assigned Candidate Re-Evaluation Copies ({reevaluations.filter(r => r.status === "ASSIGNED" || r.status === "UNDER_REVIEW").length})
                  </h3>
                </div>
              </div>

              <span className="text-xs font-bold text-amber-950 bg-amber-200/80 px-3 py-1 rounded-full border border-amber-400">
                Checked copies automatically routed to your desk
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reevaluations
                .filter(r => r.status === "ASSIGNED" || r.status === "UNDER_REVIEW")
                .map((rc) => (
                  <div
                    key={rc.id}
                    className="p-4 rounded-2xl bg-white border-2 border-stone-800 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-black text-amber-900 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                          {rc.id}
                        </span>
                        <span className="text-[10px] font-bold text-stone-500">
                          1st Score: <strong className="text-stone-900">{rc.original_score}/{rc.max_marks}</strong>
                        </span>
                      </div>

                      <div>
                        <h4 className="text-sm font-black text-stone-900">{rc.student_name}</h4>
                        <p className="text-xs font-mono text-stone-600">Roll: {rc.roll_number} • {rc.board_id}</p>
                        <p className="text-xs font-bold text-indigo-900 mt-0.5">{rc.subject}</p>
                      </div>

                      <div className="p-2.5 bg-blue-50/80 rounded-xl border border-blue-200 text-xs text-blue-950 space-y-1">
                        <strong className="block text-[10px] uppercase text-blue-800 font-black">
                          Student Appeal ({rc.disputed_question}):
                        </strong>
                        <p className="italic leading-snug">&ldquo;{rc.student_remarks}&rdquo;</p>
                      </div>

                      {rc.board_notes && (
                        <p className="text-[11px] text-stone-600 italic">
                          <strong>Board Directive:</strong> {rc.board_notes}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 border-t border-stone-200 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                        ✓ Copy Ready for Review
                      </span>

                      <Link
                        href={`/evaluation?sheet_id=${rc.sheet_db_id || 9}&mode=reevaluation&reval_id=${rc.id}`}
                        className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                        <span>Open Checked Copy →</span>
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ── 4 KPI STAT CARDS (PINNED WITH WASHI TAPE) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Card 1: Assigned Copies */}
          <div className="bg-white/90 p-5 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] relative">
            <div className="washi-tape washi-tape-yellow absolute -top-2.5 right-4 w-16 h-4 rotate-[1deg] pointer-events-none" />
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
              Assigned Bundle Quota
            </span>
            <div className="text-3xl font-black text-stone-900 mt-1">
              {totalAssigned} <span className="text-xs font-bold text-stone-500">Booklets</span>
            </div>
            <p className="text-[11px] text-stone-600 font-medium mt-1">
              Target: 40 copies/day
            </p>
          </div>

          {/* Card 2: Copies Checked */}
          <div className="bg-white/90 p-5 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] relative">
            <div className="washi-tape washi-tape-blue absolute -top-2.5 right-4 w-16 h-4 rotate-[-1deg] pointer-events-none" />
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
              Checked &amp; Approved
            </span>
            <div className="text-3xl font-black text-emerald-700 mt-1">
              {approvedCount} <span className="text-xs font-bold text-stone-500">({progressPct}%)</span>
            </div>
            <div className="w-full bg-stone-200 h-2 rounded-full mt-2 overflow-hidden border border-stone-400">
              <div
                className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.max(5, progressPct)}%` }}
              />
            </div>
          </div>

          {/* Card 3: Evaluation Velocity */}
          <div className="bg-white/90 p-5 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] relative">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
              Average Evaluation Speed
            </span>
            <div className="text-3xl font-black text-stone-900 mt-1 flex items-center gap-1.5">
              <span>3m 48s</span>
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-[11px] text-emerald-800 font-bold mt-1">
              ✓ AI Speed Boost: +68% faster
            </p>
          </div>

          {/* Card 4: Honorarium Tracker */}
          <div className="bg-white/90 p-5 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] relative">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
              Honorarium Earned
            </span>
            <div className="text-3xl font-black text-stone-900 mt-1">
              ₹{totalEarned}
            </div>
            <p className="text-[11px] text-stone-600 font-medium mt-1">
              @ ₹{honorariumRate} per booklet checked
            </p>
          </div>
        </div>

        {/* Status Notification Toast */}
        {quickFeedStatus && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-100 border-2 border-emerald-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] flex items-center justify-between gap-3 text-emerald-950 text-xs font-black animate-fade-in">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>{quickFeedStatus}</span>
            </div>
            <Link
              href="/evaluation"
              className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 shrink-0"
            >
              <span>Inspect in Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* ── QUICK FEED CANDIDATE POOL (NEW FEATURE FOR TEACHER) ── */}
        <div className="mb-8 p-5 rounded-2xl bg-[#fffcf2] border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] relative">
          <div className="washi-tape washi-tape-yellow absolute -top-3 left-10 w-28 h-5 rotate-[1deg] pointer-events-none" />
          
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[9px] bg-amber-300 text-stone-900 px-1.5 py-0.5 rounded border border-stone-800">
                  ONE-CLICK FEEDER
                </span>
                <h3 className="text-sm font-black text-stone-900">
                  Quick Feed Authentic Candidate Booklets (तुरंत उत्तर पुस्तिका फ़ीड करें)
                </h3>
              </div>
              <p className="text-[11px] text-stone-600 font-medium mt-0.5">
                RGPV CS-702 University verified 5-page handwritten answer sheets ready to grade:
              </p>
            </div>

            <button
              onClick={() => setIsFeedModalOpen(true)}
              className="px-3.5 py-1.5 bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs font-bold rounded-xl border border-stone-900 transition flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5 text-amber-300" />
              <span>Upload Custom Booklet (.PDF)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {quickCandidates.map((c) => {
              const isAlreadyFed = sheets.some((s) => s.student_id === c.id);
              const isFeedingThis = isQuickFeedingId === c.id;

              return (
                <div
                  key={c.id}
                  className={cn(
                    "p-3 rounded-xl border-2 transition flex flex-col justify-between gap-2",
                    isAlreadyFed
                      ? "bg-emerald-50/70 border-emerald-700 shadow-[2px_2px_0px_0px_rgba(4,120,87,0.7)]"
                      : "bg-white border-stone-800 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] hover:border-amber-500"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-black text-xs text-stone-900">{c.id}</span>
                      <span className={cn(
                        "text-[9px] font-pixel px-1.5 py-0.5 rounded border",
                        isAlreadyFed
                          ? "bg-emerald-200 text-emerald-950 border-emerald-400"
                          : "bg-amber-100 text-stone-900 border-amber-300"
                      )}>
                        {isAlreadyFed ? "IN QUEUE" : c.grade}
                      </span>
                    </div>
                    <div className="text-xs font-black text-stone-800 mt-0.5">{c.name}</div>
                    <div className="text-[10px] text-stone-500 font-medium leading-tight mt-0.5">{c.topic}</div>
                  </div>

                  {isAlreadyFed ? (
                    <Link
                      href="/evaluation"
                      className="w-full py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs rounded-lg transition flex items-center justify-center gap-1 text-center"
                    >
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span>Ready to Grade</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      disabled={isFeedingThis || isQuickFeedingId !== null}
                      onClick={() => handleDirectQuickFeed(c.id, c.name)}
                      className="w-full py-1.5 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-stone-950 font-black text-xs rounded-lg border border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] transition flex items-center justify-center gap-1 cursor-pointer"
                    >
                      {isFeedingThis ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-stone-950" />
                          <span>Feeding...</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-3 h-3 text-stone-950 fill-stone-950" />
                          <span>Quick Feed Script</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── TWO-COLUMN WORKBENCH: ASSIGNED SHEETS QUEUE & SUBJECT INSIGHTS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Assigned Scripts Queue */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
                  <ListOrdered className="w-5 h-5 text-stone-800" />
                  Assigned Scripts Queue ({sheets.length} Total)
                </h3>
                <p className="text-xs font-handwriting text-stone-600 text-base">
                  Click any student script to inspect pages and modify rubric marks
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsFeedModalOpen(true)}
                  className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs rounded-xl border-2 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] transition flex items-center gap-1.5 cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-stone-950" />
                  <span>Quick Feed Booklet</span>
                </button>
                <span className="text-xs font-bold bg-amber-100 text-stone-900 px-3 py-1 rounded-lg border border-stone-800">
                  {pendingCount} Copies Remaining
                </span>
              </div>
            </div>

            <div className="bg-white/90 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-stone-100/90 border-b-2 border-stone-800 text-stone-700 font-bold uppercase text-[11px]">
                      <th className="py-3 px-4">#</th>
                      <th className="py-3 px-4">Student ID / Script</th>
                      <th className="py-3 px-4">Max Marks</th>
                      <th className="py-3 px-4">Awarded Score</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y border-stone-200 font-medium text-stone-800">
                    {sheets.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-stone-500 font-semibold">
                          No answer sheets uploaded in queue yet. Upload question papers and booklets to begin.
                        </td>
                      </tr>
                    ) : (
                      sheets.map((sheet, idx) => (
                        <tr key={sheet.id || idx} className="hover:bg-amber-50/60 transition-colors">
                          <td className="py-3 px-4 font-mono font-bold text-stone-500">#{idx + 1}</td>
                          <td className="py-3 px-4">
                            <span className="font-mono font-black text-stone-900 block">
                              {sheet.student_id}
                            </span>
                            <span className="text-[10px] text-stone-500">
                              {sheet.file_name}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-bold">{sheet.max_score || 100}</td>
                          <td className="py-3 px-4">
                            <span className="font-black text-rose-700 text-sm">
                              {sheet.score || 0}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={cn(
                                "text-[10px] font-black px-2 py-0.5 rounded-full uppercase border",
                                sheet.status === "APPROVED"
                                  ? "bg-emerald-100 text-emerald-900 border-emerald-300"
                                  : sheet.status === "EVALUATED"
                                  ? "bg-blue-100 text-blue-900 border-blue-300"
                                  : "bg-amber-100 text-amber-900 border-amber-300"
                              )}
                            >
                              {sheet.status || "QUEUED"}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Link
                              href="/evaluation"
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-black text-xs rounded-lg border border-stone-900 transition"
                            >
                              <span>{sheet.status === "APPROVED" ? "Re-Inspect" : "Grade Now"}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-amber-300" />
                            </Link>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right 1 Col: Subject Guidelines & Common Deduction Heatmap */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                Examiner Guidance &amp; Rubric Rules
              </h3>
              <p className="text-xs font-handwriting text-stone-600 text-base">
                Approved by Head Examiner &amp; Board Council
              </p>
            </div>

            <div className="bg-white/90 p-5 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] space-y-4">
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-300 text-xs text-amber-950 font-medium">
                <span className="font-bold block mb-0.5">📌 Marking Scheme Notice (RGPV B.Tech CSE Sem 7):</span>
                Award full credit (14 Marks) for alternate MapReduce mapper/reducer execution traces or valid PACELC latency vs consistency derivations.
              </div>

              <div className="space-y-2.5">
                <span className="text-xs font-black uppercase text-stone-800 tracking-wide block">
                  Common Candidate Deduction Points:
                </span>

                <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-rose-950">
                    <span>Q2: CAP vs PACELC Theorem</span>
                    <span className="text-rose-700">-1.5 Marks</span>
                  </div>
                  <p className="text-[11px] text-rose-800">
                    Omitting the latency trade-off during normal operations (PACELC extension).
                  </p>
                </div>

                <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-rose-950">
                    <span>Q4: Raft Consensus Invariant</span>
                    <span className="text-rose-700">-2.0 Marks</span>
                  </div>
                  <p className="text-[11px] text-rose-800">
                    Missing randomized election timer proof against split-vote deadlocks.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t-2 border-stone-200">
                <Link
                  href="/memory"
                  className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 border-2 border-stone-800 text-stone-800 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 text-center"
                >
                  <BookOpen className="w-3.5 h-3.5 text-stone-800" />
                  <span>View Full Rubric &amp; Precedents</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── FEED ANSWER SHEET MODAL ── */}
      <FeedAnswerSheetModal
        isOpen={isFeedModalOpen}
        onClose={() => setIsFeedModalOpen(false)}
        activeExamCode="RGPV-CS-702"
        activeSubject="Cloud Computing & Distributed Systems (CS-702)"
        onSuccess={async (newSheet) => {
          setSheets((prev) => {
            const exists = prev.some((s) => s.db_id === newSheet.db_id);
            if (exists) return prev;
            return [...prev, newSheet];
          });
          setQuickFeedStatus(`✓ Candidate ${newSheet.student_id} booklet uploaded & added to queue!`);
          setTimeout(() => setQuickFeedStatus(null), 6000);
          try {
            const fresh = await ParikshakAPI.listAnswerSheets();
            if (fresh) setSheets(fresh);
          } catch {
            // keep optimistic update
          }
        }}
      />
    </div>
  );
}
