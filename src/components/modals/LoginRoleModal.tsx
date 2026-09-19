"use client";

import React, { useState } from "react";
import { useAuthRole, UserRole } from "@/context/AuthRoleContext";
import { useRouter } from "next/navigation";
import {
  Building2,
  GraduationCap,
  UserCheck,
  Sparkles,
  X,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  BookOpen,
  School
} from "lucide-react";
import { cn } from "@/lib/utils";

const BOARDS = [
  { id: "RGPV", name: "RGPV — Rajiv Gandhi Proudyogiki Vishwavidyalaya", state: "Madhya Pradesh (State Tech Univ)" },
  { id: "CBSE", name: "CBSE — Central Board of Secondary Education", state: "All India" },
  { id: "MPBSE", name: "MPBSE — Madhya Pradesh Board of Secondary Education", state: "Madhya Pradesh" },
  { id: "CISCE", name: "CISCE — Council for the Indian School Certificate", state: "All India (ICSE/ISC)" },
  { id: "ANNA_UNIV", name: "Anna University Chennai", state: "Tamil Nadu" },
];

const SUBJECTS = [
  "Cloud Computing & Distributed Systems (CS-702)",
  "Artificial Intelligence & Machine Learning (CS-701)",
  "Compiler Design & Automata (CS-703)",
  "Cyber Security & Cryptography (CS-704)",
  "Data Science & Big Data Analytics (CS-705)",
  "Internet of Things & Embedded Systems (IT-701)",
  "Distributed Systems & Cloud Architecture (IT-702)",
  "VLSI Design & Microelectronics (EC-701)",
  "Microwave & Radar Engineering (EC-702)",
  "Optical Communication Networks (EC-703)",
  "Soft Computing (CS-801)",
  "Mobile Computing (CS-802)"
];

const CLASSES = [
  "B.Tech CSE - Sem 7",
  "B.Tech IT - Sem 7",
  "B.Tech ECE - Sem 7",
  "B.Tech CSE - Sem 8",
  "Class 12",
  "Class 10"
];

export default function LoginRoleModal() {
  const { isLoginModalOpen, closeLoginModal, session, setRole } = useAuthRole();
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState<UserRole>(session.role);
  const [boardId, setBoardId] = useState(session.boardId || "RGPV");
  const [assignedSubject, setAssignedSubject] = useState(session.assignedSubject || "Cloud Computing & Distributed Systems (CS-702)");
  const [assignedClass, setAssignedClass] = useState(session.assignedClass || "B.Tech CSE - Sem 7");
  const [examinerName, setExaminerName] = useState(session.userName || "Prof. Alok Tiwari");

  if (!isLoginModalOpen) return null;

  const handleApplyLogin = () => {
    const boardObj = BOARDS.find((b) => b.id === boardId) || BOARDS[0];
    setRole(selectedRole, {
      boardId: boardObj.id,
      boardName: boardObj.name,
      assignedSubject: selectedRole === "TEACHER" ? assignedSubject : undefined,
      assignedClass: selectedRole === "TEACHER" ? assignedClass : undefined,
      userName:
        selectedRole === "BOARD_ADMIN"
          ? `Controller of Examinations (${boardObj.id})`
          : selectedRole === "STUDENT"
          ? "Student / Candidate"
          : examinerName,
    });

    closeLoginModal();

    if (selectedRole === "BOARD_ADMIN") {
      router.push("/board-admin");
    } else if (selectedRole === "STUDENT") {
      router.push("/student-portal");
    } else {
      router.push("/teacher-dashboard");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fade-in">
      {/* Modal Dialog Styled as Ruled Notebook Document */}
      <div className="ruled-paper border-2 border-stone-800 rounded-2xl shadow-[10px_10px_0px_0px_rgba(28,25,23,0.9)] max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh] relative">
        {/* Top Washi Tape Corner Accents */}
        <div className="washi-tape washi-tape-yellow absolute -top-3 left-8 w-28 h-6 rotate-[-2deg] z-20 pointer-events-none" />
        <div className="washi-tape washi-tape-blue absolute -top-3 right-16 w-24 h-6 rotate-[3deg] z-20 pointer-events-none" />

        {/* Header */}
        <div className="p-5 md:p-6 border-b-2 border-stone-800 bg-[#fefae0]/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-stone-900 text-amber-300 border-2 border-stone-900 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[10px] text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded border border-amber-400">
                  SYSTEM GATEWAY
                </span>
                <span className="text-xs font-handwriting text-stone-600 text-base">Select your role to begin</span>
              </div>
              <h3 className="text-xl font-extrabold text-stone-900 tracking-tight">Parikshak Institutional Login</h3>
            </div>
          </div>
          <button
            onClick={closeLoginModal}
            className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-800 text-stone-700 hover:text-stone-900 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Role Selection Cards */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-stone-800 uppercase tracking-wider block">
                1. Select Persona / Login Type
              </label>
              <span className="font-handwriting text-stone-500 text-sm">* Each role has separate permissions</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Board Super Admin */}
              <button
                type="button"
                onClick={() => setSelectedRole("BOARD_ADMIN")}
                className={cn(
                  "p-4 rounded-xl border-2 text-left transition flex flex-col justify-between cursor-pointer relative",
                  selectedRole === "BOARD_ADMIN"
                    ? "bg-purple-100/70 border-purple-900 shadow-[4px_4px_0px_0px_rgba(88,28,135,0.8)]"
                    : "bg-white/80 border-stone-400 hover:border-stone-800 hover:bg-white"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-purple-200 text-purple-900 border border-purple-800 flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  {selectedRole === "BOARD_ADMIN" && (
                    <span className="text-[10px] font-bold bg-purple-900 text-white px-2 py-0.5 rounded">
                      ACTIVE
                    </span>
                  )}
                </div>
                <div className="mt-3">
                  <p className="text-xs font-black text-stone-900">Board / University Admin</p>
                  <p className="text-[11px] text-stone-600 mt-1 leading-snug">
                    RGPV / CBSE / MPBSE Controller. Oversees subject checking matrix, audits examiners &amp; publishes final results.
                  </p>
                </div>
              </button>

              {/* Teacher / Evaluator */}
              <button
                type="button"
                onClick={() => setSelectedRole("TEACHER")}
                className={cn(
                  "p-4 rounded-xl border-2 text-left transition flex flex-col justify-between cursor-pointer relative",
                  selectedRole === "TEACHER"
                    ? "bg-indigo-100/70 border-indigo-900 shadow-[4px_4px_0px_0px_rgba(49,46,129,0.8)]"
                    : "bg-white/80 border-stone-400 hover:border-stone-800 hover:bg-white"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-indigo-200 text-indigo-900 border border-indigo-800 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  {selectedRole === "TEACHER" && (
                    <span className="text-[10px] font-bold bg-indigo-900 text-white px-2 py-0.5 rounded">
                      ACTIVE
                    </span>
                  )}
                </div>
                <div className="mt-3">
                  <p className="text-xs font-black text-stone-900">Teacher / Evaluator</p>
                  <p className="text-[11px] text-stone-600 mt-1 leading-snug">
                    Selects assigned board, subject &amp; class. Evaluates handwritten copies with step rubrics.
                  </p>
                </div>
              </button>

              {/* Student Portal */}
              <button
                type="button"
                onClick={() => setSelectedRole("STUDENT")}
                className={cn(
                  "p-4 rounded-xl border-2 text-left transition flex flex-col justify-between cursor-pointer relative",
                  selectedRole === "STUDENT"
                    ? "bg-emerald-100/70 border-emerald-900 shadow-[4px_4px_0px_0px_rgba(6,78,59,0.8)]"
                    : "bg-white/80 border-stone-400 hover:border-stone-800 hover:bg-white"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-emerald-200 text-emerald-900 border border-emerald-800 flex items-center justify-center">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  {selectedRole === "STUDENT" && (
                    <span className="text-[10px] font-bold bg-emerald-900 text-white px-2 py-0.5 rounded">
                      ACTIVE
                    </span>
                  )}
                </div>
                <div className="mt-3">
                  <p className="text-xs font-black text-stone-900">Student Portal</p>
                  <p className="text-[11px] text-stone-600 mt-1 leading-snug">
                    Candidate marksheet search engine. Enter roll number to view published result.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Board & Institution Selection */}
          <div className="bg-white/80 p-4 rounded-xl border-2 border-stone-800">
            <label className="text-xs font-bold text-stone-900 uppercase tracking-wider block mb-1">
              2. Select Registered Educational Board / University
            </label>
            <p className="text-[11px] text-stone-500 mb-2">
              Choose the board under which you are operating or registered.
            </p>
            <select
              value={boardId}
              onChange={(e) => setBoardId(e.target.value)}
              className="w-full text-xs font-bold p-3 bg-stone-50 border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-amber-300 outline-none text-stone-900"
            >
              {BOARDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.state})
                </option>
              ))}
            </select>
          </div>

          {/* Persona-specific Fields */}
          {selectedRole === "TEACHER" && (
            <div className="p-4 bg-indigo-50/70 rounded-xl border-2 border-indigo-900/60 space-y-4 animate-fade-in relative">
              <div className="washi-tape washi-tape-blue absolute -top-2.5 right-6 w-20 h-5 rotate-[1deg]" />
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-950 uppercase">
                <BookOpen className="w-4 h-4 text-indigo-700" />
                <span>Teacher Subject &amp; Class Allocation</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-stone-700 block mb-1">
                    Assigned Evaluation Subject
                  </label>
                  <select
                    value={assignedSubject}
                    onChange={(e) => setAssignedSubject(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none"
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-stone-700 block mb-1">
                    Class / Semester Level
                  </label>
                  <select
                    value={assignedClass}
                    onChange={(e) => setAssignedClass(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none"
                  >
                    {CLASSES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-stone-700 block mb-1">
                  Examiner Full Name / Designation
                </label>
                <input
                  type="text"
                  value={examinerName}
                  onChange={(e) => setExaminerName(e.target.value)}
                  placeholder="e.g., Prof. S. Mehta, Senior Examiner"
                  className="w-full text-xs font-medium p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none"
                />
              </div>
            </div>
          )}

          {selectedRole === "BOARD_ADMIN" && (
            <div className="p-4 bg-purple-50/80 rounded-xl border-2 border-purple-900/60 flex items-start gap-3 animate-fade-in relative">
              <div className="washi-tape washi-tape-yellow absolute -top-2.5 right-6 w-20 h-5 rotate-[-1deg]" />
              <School className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-purple-950">
                  Board Controller Desk Activated for {boardId}
                </p>
                <p className="text-[11px] text-purple-800 mt-0.5 leading-relaxed">
                  You will have access to the Board Controller Dashboard to appoint teachers, monitor subject-wise checking completion matrix, audit examiners, and publish course-wise consolidated results for the cohort.
                </p>
              </div>
            </div>
          )}

          {selectedRole === "STUDENT" && (
            <div className="p-4 bg-emerald-50/80 rounded-xl border-2 border-emerald-900/60 flex items-start gap-3 animate-fade-in relative">
              <div className="washi-tape washi-tape-yellow absolute -top-2.5 right-6 w-20 h-5 rotate-[2deg]" />
              <UserCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-emerald-950">
                  Public Candidate Results Portal
                </p>
                <p className="text-[11px] text-emerald-800 mt-0.5 leading-relaxed">
                  You will be directed to the official student marksheet search engine to look up multi-subject scores by Roll Number / Enrollment Number.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-100/90 border-t-2 border-stone-800 flex items-center justify-between">
          <button
            type="button"
            onClick={closeLoginModal}
            className="px-4 py-2 text-xs font-bold text-stone-600 hover:text-stone-900 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApplyLogin}
            className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-2 cursor-pointer"
          >
            <span>Proceed to {selectedRole === "BOARD_ADMIN" ? "Board Dashboard" : selectedRole === "STUDENT" ? "Student Portal" : "Teacher Dashboard"}</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </button>
        </div>
      </div>
    </div>
  );
}
