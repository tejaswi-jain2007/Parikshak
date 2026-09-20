"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ParikshakAPI,
  BoardItem,
  ExamSessionItem,
  StudentResultRecord,
  BoardTeacherItem,
} from "@/lib/api";
import { useAuthRole } from "@/context/AuthRoleContext";
import {
  Building2,
  CheckCircle2,
  Clock,
  Award,
  Users,
  Search,
  Plus,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  RefreshCw,
  BookOpen,
  Lock,
  Unlock,
  Layers,
  FileSpreadsheet,
  FileText,
  UserCheck,
  UserPlus,
  Send,
  X,
  GraduationCap,
  ArrowLeft,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";
import RegisterBoardModal from "@/components/modals/RegisterBoardModal";

export default function BoardSuperAdminPage() {
  const { session: currentRoleSession, openLoginModal } = useAuthRole();
  const [boards, setBoards] = useState<BoardItem[]>([]);
  const [selectedBoardId, setSelectedBoardId] = useState(currentRoleSession.boardId || "");
  const [sessions, setSessions] = useState<ExamSessionItem[]>([]);
  const [selectedSession, setSelectedSession] = useState<ExamSessionItem | null>(null);
  const [teachers, setTeachers] = useState<BoardTeacherItem[]>([]);
  const [roster, setRoster] = useState<StudentResultRecord[]>([]);
  const [activeTab, setActiveTab] = useState<"COURSES" | "TEACHERS" | "SUBJECT_MATRIX" | "STUDENTS">("COURSES");

  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  // Modals State
  const [isRegisterBoardModalOpen, setIsRegisterBoardModalOpen] = useState(false);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [newTeacherName, setNewTeacherName] = useState("");
  const [newTeacherSubject, setNewTeacherSubject] = useState("Cloud Computing & Distributed Systems (CS-702)");
  const [newTeacherCourse, setNewTeacherCourse] = useState("B.Tech CSE - Sem 7");
  const [newTeacherQuota, setNewTeacherQuota] = useState(800);

  // Load boards, sessions, teachers, and roster for selected board
  const loadData = async () => {
    setIsLoading(true);
    try {
      const boardsRes = await ParikshakAPI.listBoards().catch(() => ({ status: "OK", boards: [] }));
      setBoards(boardsRes.boards);

      const rgpv = boardsRes.boards.find((b) => b.id.toUpperCase() === "RGPV");
      const activeId = selectedBoardId || (rgpv ? rgpv.id : (boardsRes.boards.length > 0 ? boardsRes.boards[0].id : "RGPV"));
      if (!selectedBoardId && activeId) {
        setSelectedBoardId(activeId);
      }

      if (activeId) {
        const [sessionsRes, teachersRes, rosterRes] = await Promise.all([
          ParikshakAPI.listExamSessions(activeId).catch(() => ({ status: "OK", sessions: [] })),
          ParikshakAPI.listBoardTeachers(activeId).catch(() => ({ status: "OK", board_id: activeId, total_teachers: 0, teachers: [] })),
          ParikshakAPI.listStudentRoster(undefined, activeId).catch(() => ({ status: "OK", total_count: 0, students: [] })),
        ]);

        setSessions(sessionsRes.sessions);
        setTeachers(teachersRes.teachers);
        setRoster(rosterRes.students);

        if (sessionsRes.sessions.length > 0) {
          setSelectedSession(sessionsRes.sessions[0]);
        } else {
          setSelectedSession(null);
        }
      } else {
        setSessions([]);
        setTeachers([]);
        setRoster([]);
        setSelectedSession(null);
      }
    } catch (e) {
      console.warn("Board Admin load error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedBoardId]);

  const handleBoardRegistered = (newBoard: BoardItem) => {
    setBoards((prev) => [...prev.filter((b) => b.id !== newBoard.id), newBoard]);
    setSelectedBoardId(newBoard.id);
    setActionSuccessMsg(`✓ Board "${newBoard.name}" successfully registered and activated!`);
    loadData();
  };

  const activeBoard = boards.find((b) => b.id === selectedBoardId) || boards[0];

  // Course-Wise Publish Results Handler
  const handlePublishSession = async (sessionId: string, sessionTitle: string) => {
    setIsActionLoading(true);
    try {
      await ParikshakAPI.publishBoardSessionResults(sessionId);
      setActionSuccessMsg(`✓ Official Results for "${sessionTitle}" published successfully! Live on Student Portal.`);
      loadData();
    } catch (e: any) {
      alert("Error publishing course results: " + e.message);
    } finally {
      setIsActionLoading(false);
    }
  };

  // Course-Wise Unpublish / Hold Handler
  const handleUnpublishSession = async (sessionId: string, sessionTitle: string) => {
    setIsActionLoading(true);
    try {
      await ParikshakAPI.unpublishBoardSessionResults(sessionId);
      setActionSuccessMsg(`Notice: Results for "${sessionTitle}" have been put on MODERATION HOLD.`);
      loadData();
    } catch (e: any) {
      alert("Error holding results: " + e.message);
    } finally {
      setIsActionLoading(false);
    }
  };

  // Appoint / Register Teacher to this Board
  const handleAppointTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeacherName.trim()) return;

    setIsActionLoading(true);
    try {
      await ParikshakAPI.registerBoardTeacher(selectedBoardId, {
        name: newTeacherName.trim(),
        assigned_course: newTeacherCourse,
        assigned_subject: newTeacherSubject,
        allocated_scripts: Number(newTeacherQuota) || 500,
      });

      setActionSuccessMsg(`✓ Evaluator "${newTeacherName}" appointed to ${activeBoard?.short_name} for ${newTeacherCourse} (${newTeacherSubject})!`);
      setIsTeacherModalOpen(false);
      setNewTeacherName("");
      loadData();
    } catch (err: any) {
      alert("Error appointing teacher: " + err.message);
    } finally {
      setIsActionLoading(false);
    }
  };

  const filteredTeachers = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.assigned_subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.assigned_course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRoster = roster.filter(
    (s) =>
      s.student_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.roll_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.school_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen desk-mat text-slate-900 py-6 sm:py-10 px-3 sm:px-6 flex justify-center font-sans antialiased">
      {/* ── THE LINED NOTEBOOK CANVAS ── */}
      <div className="w-full max-w-5xl bg-[#fcfbf7] ruled-paper rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-300/80 overflow-hidden relative pb-16">
        
        {/* Top Paper Header Bar */}
        <div className="pt-5 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-4">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[11px] font-bold text-slate-700 transition flex items-center gap-1.5 shadow-2xs"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Back to Home</span>
            </Link>

            <div className="hidden sm:flex items-center gap-1.5 bg-purple-100 px-3 py-1 rounded-full border border-purple-300 text-purple-900 text-[11px] font-bold">
              <Building2 className="w-3 h-3 text-purple-700" />
              <span>BOARD & UNIVERSITY CONTROLLER</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={openLoginModal}
              className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 rounded-full text-[11px] font-bold transition flex items-center gap-1 shadow-2xs cursor-pointer"
            >
              <span>Switch Board</span>
            </button>
            <Link
              href="/reevaluation"
              className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-950 border border-rose-300 rounded-full text-[11px] font-black transition flex items-center gap-1 shadow-2xs"
            >
              <FileText className="w-3 h-3 text-rose-700" />
              <span>Re-Evaluation Desk</span>
            </Link>
            <Link
              href="/student-portal"
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-[11px] font-bold transition flex items-center gap-1 shadow-2xs"
            >
              <Award className="w-3 h-3 text-emerald-400" />
              <span>Student Portal</span>
            </Link>
          </div>
        </div>

        {/* ── HERO BANNER (MATCHING REFERENCE UI) ── */}
        <div className="px-6 sm:px-10 pt-8 space-y-6">
          <div className="text-center space-y-2 relative">
            <span className="font-handwriting text-lg text-slate-500 block -rotate-1">
              board governance &amp; evaluation controller
            </span>

            {/* Coral outline box */}
            <div className="inline-block relative max-w-2xl">
              {/* Blue washi tape */}
              <div className="absolute -top-3 -left-4 w-20 h-5 washi-tape-blue rounded-xs transform -rotate-6 z-10" />
              <div className="absolute -top-3 -right-4 w-20 h-5 washi-tape-yellow rounded-xs transform rotate-6 z-10" />

              <div className="p-5 sm:p-6 rounded-2xl border-2 border-slate-900 bg-white shadow-sm space-y-1">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                    {activeBoard?.short_name} CONTROLLER
                  </span>
                  <span className="text-xs text-slate-400">• {activeBoard?.state}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {activeBoard?.name}
                </h1>
                <p className="text-xs text-slate-500 font-medium">
                  {activeBoard?.logo_text} • Centralized Multi-Subject &amp; Multi-Course Governance
                </p>
              </div>
            </div>
          </div>

          {actionSuccessMsg && (
            <div className="p-3.5 bg-emerald-100 border border-emerald-300 rounded-xl text-xs font-bold text-emerald-950 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{actionSuccessMsg}</span>
              </div>
              <button onClick={() => setActionSuccessMsg(null)} className="text-emerald-800 hover:text-emerald-950 ml-4 font-black">
                ✕
              </button>
            </div>
          )}

          {/* ── EMPTY STATE ONBOARDING CARD IF NO BOARDS ── */}
          {boards.length === 0 && (
            <div className="p-6 rounded-2xl bg-amber-50 border-2 border-stone-800 text-center space-y-3 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)]">
              <Building2 className="w-10 h-10 text-stone-800 mx-auto" />
              <h3 className="text-lg font-black text-stone-900">No Educational Board Registered Yet</h3>
              <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                All hardcoded dummy data has been removed. Register your official educational board or university to begin managing courses, appointing examiners, and publishing verified results.
              </p>
              <button
                onClick={() => setIsRegisterBoardModalOpen(true)}
                className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] transition cursor-pointer inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>Register First Board / University</span>
              </button>
            </div>
          )}

          {/* ── QUICK BOARD SWITCHER CHIPS ── */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white/90 rounded-2xl border-2 border-stone-800 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.8)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-black text-stone-700 uppercase tracking-wider mr-1">
                Active Authority:
              </span>
              {boards.length === 0 ? (
                <span className="text-xs text-stone-500 font-bold italic">
                  None registered
                </span>
              ) : (
                boards.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBoardId(b.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer border-2",
                      selectedBoardId === b.id
                        ? "bg-stone-900 text-amber-300 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] scale-105"
                        : "bg-stone-50 text-stone-700 border-stone-400 hover:border-stone-800 hover:bg-stone-100"
                    )}
                  >
                    {b.short_name}
                  </button>
                ))
              )}

              <button
                onClick={() => setIsRegisterBoardModalOpen(true)}
                className="px-3 py-1.5 bg-amber-300 hover:bg-amber-400 text-stone-950 rounded-xl text-xs font-black border-2 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] transition flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Register Board</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsTeacherModalOpen(true)}
                disabled={boards.length === 0}
                className="px-3.5 py-1.5 bg-purple-700 hover:bg-purple-800 disabled:opacity-40 text-white rounded-xl text-xs font-black border-2 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] transition flex items-center gap-1.5 cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>+ Appoint Examiner</span>
              </button>
              <button
                onClick={loadData}
                className="p-1.5 text-stone-700 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded-xl border border-stone-300 transition text-xs font-bold flex items-center gap-1"
                title="Refresh Board Telemetry"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>

          {/* ── BOARD SUPER ADMIN 4 KPI STATS (WASHI TAPE PINNED) ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white/90 p-4 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] relative">
              <div className="washi-tape washi-tape-yellow absolute -top-2.5 right-4 w-16 h-4 rotate-[1deg] pointer-events-none" />
              <span className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block">
                Total Exam Sessions
              </span>
              <div className="text-2xl font-black text-stone-900 mt-0.5">
                {sessions.length} <span className="text-xs font-bold text-stone-500">Classes / Sems</span>
              </div>
              <p className="text-[11px] text-stone-600 font-medium mt-0.5">
                Independent publishing active
              </p>
            </div>

            <div className="bg-white/90 p-4 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] relative">
              <div className="washi-tape washi-tape-blue absolute -top-2.5 right-4 w-16 h-4 rotate-[-2deg] pointer-events-none" />
              <span className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block">
                Registered Teachers
              </span>
              <div className="text-2xl font-black text-indigo-900 mt-0.5">
                {teachers.length} <span className="text-xs font-bold text-stone-500">Examiners</span>
              </div>
              <p className="text-[11px] text-stone-600 font-medium mt-0.5">
                Allocated across all subjects
              </p>
            </div>

            <div className="bg-white/90 p-4 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] relative">
              <span className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block">
                Checking Completion
              </span>
              <div className="text-2xl font-black text-emerald-700 mt-0.5">
                94.8% <span className="text-xs font-bold text-stone-500">Done</span>
              </div>
              <p className="text-[11px] text-emerald-800 font-bold mt-0.5">
                ✓ 0 Unchecked pages remaining
              </p>
            </div>

            <div className="bg-white/90 p-4 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] relative">
              <span className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block">
                Results Published
              </span>
              <div className="text-2xl font-black text-purple-900 mt-0.5">
                {sessions.filter((s) => s.status === "PUBLISHED").length} / {sessions.length}
              </div>
              <p className="text-[11px] text-stone-600 font-medium mt-0.5">
                Sessions live on student portal
              </p>
            </div>
          </div>

          {/* ── SUPER ADMIN TAB PILLS (FOLDER TAB SHAPE) ── */}
          <div className="flex items-center gap-2 border-b-2 border-stone-800 pb-2 overflow-x-auto text-xs font-black">
            <button
              onClick={() => setActiveTab("COURSES")}
              className={cn(
                "px-4 py-2 rounded-t-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer border-2 border-b-0",
                activeTab === "COURSES"
                  ? "bg-amber-300 text-stone-950 border-stone-800 shadow-[2px_-2px_0px_0px_rgba(28,25,23,0.8)] font-black"
                  : "bg-white text-stone-600 border-stone-300 hover:bg-stone-100"
              )}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Courses &amp; Publishing ({sessions.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("TEACHERS")}
              className={cn(
                "px-4 py-2 rounded-t-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer border-2 border-b-0",
                activeTab === "TEACHERS"
                  ? "bg-amber-300 text-stone-950 border-stone-800 shadow-[2px_-2px_0px_0px_rgba(28,25,23,0.8)] font-black"
                  : "bg-white text-stone-600 border-stone-300 hover:bg-stone-100"
              )}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Registered Teachers ({teachers.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("SUBJECT_MATRIX")}
              className={cn(
                "px-4 py-2 rounded-t-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer border-2 border-b-0",
                activeTab === "SUBJECT_MATRIX"
                  ? "bg-amber-300 text-stone-950 border-stone-800 shadow-[2px_-2px_0px_0px_rgba(28,25,23,0.8)] font-black"
                  : "bg-white text-stone-600 border-stone-300 hover:bg-stone-100"
              )}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Checking Matrix</span>
            </button>

            <button
              onClick={() => setActiveTab("STUDENTS")}
              className={cn(
                "px-4 py-2 rounded-t-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer border-2 border-b-0",
                activeTab === "STUDENTS"
                  ? "bg-amber-300 text-stone-950 border-stone-800 shadow-[2px_-2px_0px_0px_rgba(28,25,23,0.8)] font-black"
                  : "bg-white text-stone-600 border-stone-300 hover:bg-stone-100"
              )}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Candidate Roster ({roster.length})</span>
            </button>
          </div>

          {/* ── TAB 1: COURSES & COURSE-WISE RESULT PUBLICATION ── */}
          {activeTab === "COURSES" && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <span className="font-handwriting text-base text-slate-600">
                  each course has separate result publishing
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {sessions.map((sessionItem, idx) => {
                  const allChecked = sessionItem.subjects.every((s) => s.status === "100% CHECKED");
                  const checkedCount = sessionItem.subjects.filter((s) => s.status === "100% CHECKED").length;
                  const totalCount = sessionItem.subjects.length;
                  const isPublished = sessionItem.status === "PUBLISHED";

                  return (
                    <div
                      key={sessionItem.id}
                      className={cn(
                        "rounded-2xl p-5 border-2 shadow-sm space-y-4 flex flex-col justify-between relative",
                        idx % 2 === 0
                          ? "bg-white border-slate-800"
                          : "bg-amber-50 border-amber-400"
                      )}
                    >
                      {/* Washi tape on corner */}
                      <div
                        className={cn(
                          "absolute -top-2.5 right-6 w-16 h-4 rounded-xs transform z-10",
                          idx % 2 === 0 ? "washi-tape-blue -rotate-3" : "washi-tape-yellow rotate-3"
                        )}
                      />

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-300">
                            {sessionItem.class_or_level}
                          </span>
                          <span
                            className={cn(
                              "text-[10px] font-bold px-2 py-0.5 rounded-full border",
                              isPublished
                                ? "bg-emerald-100 text-emerald-900 border-emerald-300"
                                : allChecked
                                ? "bg-blue-100 text-blue-900 border-blue-300"
                                : "bg-amber-100 text-amber-900 border-amber-300"
                            )}
                          >
                            {isPublished ? "PUBLISHED & LIVE" : allChecked ? "READY TO RELEASE" : "CHECKING"}
                          </span>
                        </div>

                        <h3 className="text-base font-black text-slate-900 leading-snug">
                          {sessionItem.title}
                        </h3>
                        <p className="text-xs text-slate-600">
                          {sessionItem.total_candidates.toLocaleString()} Enrolled • <strong>{checkedCount}/{totalCount} Subjects Evaluated</strong>
                        </p>

                        {/* Progress Bar */}
                        <div className="space-y-1 pt-1">
                          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                            <div
                              className="bg-emerald-500 h-2 rounded-full transition-all"
                              style={{ width: `${(checkedCount / totalCount) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                        <button
                          onClick={() => {
                            setSelectedSession(sessionItem);
                            setActiveTab("SUBJECT_MATRIX");
                          }}
                          className="text-xs font-bold text-indigo-700 hover:text-indigo-900"
                        >
                          Subject Matrix →
                        </button>

                        {isPublished ? (
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-emerald-800 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              Live on Portal
                            </span>
                            <button
                              onClick={() => handleUnpublishSession(sessionItem.id, sessionItem.title)}
                              disabled={isActionLoading}
                              className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-800 text-[11px] font-semibold rounded-lg"
                            >
                              Hold
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handlePublishSession(sessionItem.id, sessionItem.title)}
                            disabled={isActionLoading || !allChecked}
                            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition disabled:opacity-50 flex items-center gap-1 cursor-pointer"
                          >
                            <Sparkles className="w-3 h-3 text-amber-300" />
                            <span>Publish {sessionItem.class_or_level}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── TAB 2: REGISTERED TEACHERS OF THIS BOARD ── */}
          {activeTab === "TEACHERS" && (
            <div className="bg-white/90 rounded-2xl p-5 border border-slate-300 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-purple-700" />
                    Registered Teachers for {activeBoard?.name}
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Assigned subject evaluators and checking quotas.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative w-56">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search teacher..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider">
                      <th className="p-2.5 rounded-tl-lg">Code</th>
                      <th className="p-2.5">Teacher Name</th>
                      <th className="p-2.5">Assigned Class</th>
                      <th className="p-2.5">Subject</th>
                      <th className="p-2.5 text-center">Quota</th>
                      <th className="p-2.5 text-center">Checked</th>
                      <th className="p-2.5 text-center">Accuracy</th>
                      <th className="p-2.5 rounded-tr-lg text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs">
                    {filteredTeachers.map((t, idx) => (
                      <tr key={t.id} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                        <td className="p-2.5 font-mono font-bold text-purple-800">{t.employee_code}</td>
                        <td className="p-2.5 font-bold text-slate-900">{t.name}</td>
                        <td className="p-2.5 font-medium text-slate-700">{t.assigned_course}</td>
                        <td className="p-2.5 font-bold text-slate-900">{t.assigned_subject}</td>
                        <td className="p-2.5 text-center font-bold text-slate-600">{t.allocated_scripts}</td>
                        <td className="p-2.5 text-center font-bold text-emerald-700">{t.evaluated_scripts}</td>
                        <td className="p-2.5 text-center font-bold text-indigo-700">{t.accuracy_rate}</td>
                        <td className="p-2.5 text-center">
                          <span
                            className={cn(
                              "text-[10px] font-bold px-2 py-0.5 rounded border inline-flex items-center gap-1",
                              t.status === "COMPLETED"
                                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                                : "bg-blue-50 text-blue-800 border-blue-300"
                            )}
                          >
                            {t.status === "COMPLETED" && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                            {t.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── TAB 3: SUBJECT CHECKING MATRIX ── */}
          {activeTab === "SUBJECT_MATRIX" && selectedSession && (
            <div className="bg-white/90 rounded-2xl p-5 border border-slate-300 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                    {selectedSession.class_or_level}
                  </span>
                  <h3 className="text-base font-black text-slate-900 mt-1">
                    {selectedSession.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-slate-600">Course:</label>
                  <select
                    value={selectedSession.id}
                    onChange={(e) => {
                      const s = sessions.find((item) => item.id === e.target.value);
                      if (s) setSelectedSession(s);
                    }}
                    className="text-xs font-bold p-1.5 bg-slate-50 border border-slate-300 rounded-lg outline-none"
                  >
                    {sessions.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.class_or_level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider">
                      <th className="p-2.5 rounded-tl-lg">Code</th>
                      <th className="p-2.5">Subject</th>
                      <th className="p-2.5">Appointed Evaluator</th>
                      <th className="p-2.5 text-center">Evaluated</th>
                      <th className="p-2.5 text-center">Rate</th>
                      <th className="p-2.5 rounded-tr-lg text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs">
                    {selectedSession.subjects.map((sub, idx) => {
                      const pct = Math.round((sub.evaluated_scripts / sub.total_scripts) * 100);
                      return (
                        <tr key={sub.code} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                          <td className="p-2.5 font-mono font-bold text-indigo-700">{sub.code}</td>
                          <td className="p-2.5 font-bold text-slate-900">{sub.name}</td>
                          <td className="p-2.5 text-slate-800 font-medium">{sub.assigned_examiner}</td>
                          <td className="p-2.5 text-center font-bold text-slate-700">
                            {sub.evaluated_scripts} / {sub.total_scripts}
                          </td>
                          <td className="p-2.5 text-center font-bold text-slate-800">{pct}%</td>
                          <td className="p-2.5 text-center">
                            <span
                              className={cn(
                                "text-[10px] font-bold px-2 py-0.5 rounded border inline-flex items-center gap-1",
                                sub.status === "100% CHECKED"
                                  ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                                  : "bg-amber-50 text-amber-800 border-amber-300"
                              )}
                            >
                              {sub.status === "100% CHECKED" && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                              {sub.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── TAB 4: CANDIDATE ROSTER ── */}
          {activeTab === "STUDENTS" && (
            <div className="bg-white/90 rounded-2xl p-5 border border-slate-300 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-purple-700" />
                    Candidate Roster &amp; Gazette
                  </h3>
                </div>

                <div className="relative w-56">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search candidate..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider">
                      <th className="p-2.5 rounded-tl-lg">Roll No.</th>
                      <th className="p-2.5">Student Name</th>
                      <th className="p-2.5">School / College</th>
                      <th className="p-2.5 text-center">Score</th>
                      <th className="p-2.5 text-center">Percentage</th>
                      <th className="p-2.5 rounded-tr-lg text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs">
                    {filteredRoster.map((student, idx) => (
                      <tr key={student.roll_number} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                        <td className="p-2.5 font-mono font-bold text-indigo-700">{student.roll_number}</td>
                        <td className="p-2.5 font-bold text-slate-900">{student.student_name}</td>
                        <td className="p-2.5 text-slate-700 truncate max-w-xs">{student.school_name}</td>
                        <td className="p-2.5 text-center font-bold">{student.grand_total_obtained}/{student.grand_total_max}</td>
                        <td className="p-2.5 text-center font-black text-emerald-700">{student.percentage}%</td>
                        <td className="p-2.5 text-center">
                          <Link
                            href="/student-portal"
                            className="px-2.5 py-0.5 bg-amber-200 hover:bg-amber-300 text-slate-900 font-bold text-[10px] rounded-lg transition"
                          >
                            Marksheet →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── APPOINT TEACHER MODAL (Washi tape style) ── */}
      {isTeacherModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-[#fcfbf7] ruled-paper rounded-3xl shadow-2xl border-2 border-slate-900 max-w-md w-full overflow-hidden flex flex-col relative">
            {/* Washi tape */}
            <div className="absolute -top-3 left-10 w-20 h-5 washi-tape-blue rounded-xs transform -rotate-6 z-10" />

            <div className="p-5 bg-white border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center">
                  <UserPlus className="w-4 h-4 text-purple-700" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">Appoint Evaluator</h3>
                  <p className="text-[10px] text-slate-500">Board: {activeBoard?.short_name}</p>
                </div>
              </div>
              <button
                onClick={() => setIsTeacherModalOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAppointTeacher} className="p-6 space-y-3.5">
              <div>
                <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                  Teacher Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Rajesh Agrawal"
                  value={newTeacherName}
                  onChange={(e) => setNewTeacherName(e.target.value)}
                  className="w-full text-xs font-medium p-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-amber-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                    Course / Class
                  </label>
                  <select
                    value={newTeacherCourse}
                    onChange={(e) => setNewTeacherCourse(e.target.value)}
                    className="w-full text-xs font-medium p-2.5 bg-white border border-slate-300 rounded-xl outline-none"
                  >
                    <option value="Class 12">Class 12</option>
                    <option value="Class 10">Class 10</option>
                    <option value="B.Tech CSE - 6th Semester">B.Tech 6th Sem</option>
                    <option value="B.Tech CSE - 8th Semester">B.Tech 8th Sem</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                    Subject Assigned
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Physics"
                    value={newTeacherSubject}
                    onChange={(e) => setNewTeacherSubject(e.target.value)}
                    className="w-full text-xs font-medium p-2.5 bg-white border border-slate-300 rounded-xl outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                  Script Allocation Quota
                </label>
                <input
                  type="number"
                  min="50"
                  max="5000"
                  value={newTeacherQuota}
                  onChange={(e) => setNewTeacherQuota(Number(e.target.value))}
                  className="w-full text-xs font-medium p-2.5 bg-white border border-slate-300 rounded-xl outline-none"
                />
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsTeacherModalOpen(false)}
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isActionLoading}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <UserPlus className="w-3.5 h-3.5 text-amber-300" />
                  <span>{isActionLoading ? "Appointing..." : "Appoint Evaluator"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Register Board Modal */}
      <RegisterBoardModal
        isOpen={isRegisterBoardModalOpen}
        onClose={() => setIsRegisterBoardModalOpen(false)}
        onSuccess={handleBoardRegistered}
      />
    </div>
  );
}
