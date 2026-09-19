"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthRole } from "@/context/AuthRoleContext";
import { ParikshakAPI, BoardItem } from "@/lib/api";
import {
  GraduationCap,
  X,
  CheckCircle2,
  Sparkles,
  BookOpen,
  UserCheck,
  ShieldCheck,
  ArrowRight,
  Layers,
  Building2,
  Mail,
  User,
  RotateCcw
} from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_BOARDS = [
  { id: "RGPV", name: "RGPV — Rajiv Gandhi Proudyogiki Vishwavidyalaya", state: "Madhya Pradesh" },
  { id: "CBSE", name: "CBSE — Central Board of Secondary Education", state: "All India" },
  { id: "MPBSE", name: "MPBSE — Madhya Pradesh Board of Secondary Education", state: "Madhya Pradesh" },
  { id: "CISCE", name: "CISCE — Council for the Indian School Certificate", state: "All India" },
];

const RGPV_SUBJECTS = [
  "Cloud Computing & Distributed Systems (CS-702)",
  "Artificial Intelligence & Machine Learning (CS-701)",
  "Compiler Design & Automata (CS-703)",
  "Cyber Security & Cryptography (CS-704)",
  "Data Science & Big Data Analytics (CS-705)",
  "Distributed Systems & Cloud Architecture (IT-702)",
  "Internet of Things & Embedded Systems (IT-701)",
  "VLSI Design & Microelectronics (EC-701)",
  "Physics",
  "Mathematics",
  "Chemistry"
];

const COURSES = [
  "B.Tech CSE - Sem 7",
  "B.Tech IT - Sem 7",
  "B.Tech ECE - Sem 7",
  "B.Tech CSE - Sem 8",
  "Class 12 (Higher Secondary)",
  "Class 10 (Secondary)"
];

interface TeacherAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "LOGIN" | "REGISTER";
  onSuccess?: () => void;
}

export default function TeacherAuthModal({
  isOpen,
  onClose,
  initialTab = "LOGIN",
  onSuccess,
}: TeacherAuthModalProps) {
  const router = useRouter();
  const { setRole } = useAuthRole();
  const [activeTab, setActiveTab] = useState<"LOGIN" | "REGISTER">(initialTab);
  const [boards, setBoards] = useState<BoardItem[]>([]);

  // Login Form State
  const [loginBoardId, setLoginBoardId] = useState("RGPV");
  const [loginSubject, setLoginSubject] = useState("Cloud Computing & Distributed Systems (CS-702)");
  const [loginCourse, setLoginCourse] = useState("B.Tech CSE - Sem 7");
  const [loginTeacherName, setLoginTeacherName] = useState("Prof. Alok Tiwari");
  const [loginEmail, setLoginEmail] = useState("alok.tiwari@uitrgpv.ac.in");

  // Registration Form State
  const [regBoardId, setRegBoardId] = useState("RGPV");
  const [regName, setRegName] = useState("");
  const [regDesignation, setRegDesignation] = useState("Senior Evaluator");
  const [regDepartment, setRegDepartment] = useState("Computer Science & Engineering");
  const [regSubject, setRegSubject] = useState("Cloud Computing & Distributed Systems (CS-702)");
  const [regCourse, setRegCourse] = useState("B.Tech CSE - Sem 7");
  const [regQuota, setRegQuota] = useState(800);
  const [regEmail, setRegEmail] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    ParikshakAPI.listBoards()
      .then((res) => {
        if (res.boards && res.boards.length > 0) {
          setBoards(res.boards);
        }
      })
      .catch(() => {});
  }, []);

  if (!isOpen) return null;

  const boardOptions = boards.length > 0
    ? boards.map(b => ({ id: b.id, name: `${b.short_name || b.id} — ${b.name}`, state: b.state }))
    : DEFAULT_BOARDS;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginTeacherName.trim()) {
      setErrorMsg("Teacher name is required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    const selectedBoard = boardOptions.find(b => b.id.toUpperCase() === loginBoardId.toUpperCase()) || boardOptions[0];

    setTimeout(() => {
      setRole("TEACHER", {
        boardId: selectedBoard.id,
        boardName: selectedBoard.name,
        userName: loginTeacherName.trim(),
        assignedSubject: loginSubject,
        assignedClass: loginCourse,
      });

      setSuccessMsg(`✓ Welcome back, ${loginTeacherName}! Opening ${loginSubject} evaluation desk...`);
      setTimeout(() => {
        setIsSubmitting(false);
        if (onSuccess) onSuccess();
        onClose();
        router.push("/teacher-dashboard");
      }, 700);
    }, 400);
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) {
      setErrorMsg("Teacher full name is required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const selectedBoard = boardOptions.find(b => b.id.toUpperCase() === regBoardId.toUpperCase()) || boardOptions[0];

      const res = await ParikshakAPI.registerBoardTeacher(regBoardId, {
        name: regName.trim(),
        designation: regDesignation,
        department: regDepartment,
        assigned_course: regCourse,
        assigned_subject: regSubject,
        allocated_scripts: Number(regQuota) || 500,
        email: regEmail.trim() || undefined,
      });

      setRole("TEACHER", {
        boardId: selectedBoard.id,
        boardName: selectedBoard.name,
        userName: regName.trim(),
        assignedSubject: regSubject,
        assignedClass: regCourse,
      });

      setSuccessMsg(res.message || `✓ Evaluator '${regName}' registered successfully! Redirecting to evaluation desk...`);
      setTimeout(() => {
        setIsSubmitting(false);
        if (onSuccess) onSuccess();
        onClose();
        router.push("/teacher-dashboard");
      }, 1000);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to register teacher. Please check board connection.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fade-in">
      <div className="ruled-paper border-2 border-stone-800 rounded-2xl shadow-[10px_10px_0px_0px_rgba(28,25,23,0.9)] max-w-xl w-full overflow-hidden flex flex-col max-h-[92vh] relative">
        {/* Washi Tape Corner Strips */}
        <div className="washi-tape washi-tape-yellow absolute -top-3 left-10 w-28 h-6 rotate-[-3deg] z-20 pointer-events-none" />
        <div className="washi-tape washi-tape-blue absolute -top-3 right-12 w-24 h-6 rotate-[2deg] z-20 pointer-events-none" />

        {/* Header */}
        <div className="p-5 md:p-6 border-b-2 border-stone-800 bg-[#fefae0]/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-stone-900 text-amber-300 border-2 border-stone-900 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]">
              <GraduationCap className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[10px] text-indigo-900 bg-indigo-200/80 px-2 py-0.5 rounded border border-indigo-400">
                  TEACHER PORTAL
                </span>
                <span className="text-xs font-handwriting text-stone-600 text-base">Evaluator Authentication</span>
              </div>
              <h3 className="text-xl font-extrabold text-stone-900 tracking-tight">
                {activeTab === "LOGIN" ? "Teacher / Evaluator Login" : "Register as New Teacher"}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-800 text-stone-700 hover:text-stone-900 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex items-center border-b-2 border-stone-800 bg-stone-100/90 px-6 pt-3 gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab("LOGIN");
              setErrorMsg(null);
            }}
            className={cn(
              "px-4 py-2 text-xs font-black rounded-t-xl transition border-t-2 border-x-2 border-stone-800 flex items-center gap-1.5 cursor-pointer -mb-[2px]",
              activeTab === "LOGIN"
                ? "bg-white text-indigo-950 shadow-[2px_-2px_0px_0px_rgba(28,25,23,0.8)] z-10"
                : "bg-stone-200 text-stone-600 hover:bg-stone-300 border-b-2 border-b-stone-800"
            )}
          >
            <User className="w-3.5 h-3.5 text-indigo-700" />
            <span>Teacher Login</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("REGISTER");
              setErrorMsg(null);
            }}
            className={cn(
              "px-4 py-2 text-xs font-black rounded-t-xl transition border-t-2 border-x-2 border-stone-800 flex items-center gap-1.5 cursor-pointer -mb-[2px]",
              activeTab === "REGISTER"
                ? "bg-white text-indigo-950 shadow-[2px_-2px_0px_0px_rgba(28,25,23,0.8)] z-10"
                : "bg-stone-200 text-stone-600 hover:bg-stone-300 border-b-2 border-b-stone-800"
            )}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Register as Teacher</span>
          </button>
        </div>

        {/* Notifications */}
        <div className="px-6 pt-4">
          {successMsg && (
            <div className="p-3 bg-emerald-100/90 border-2 border-emerald-800 rounded-xl text-xs font-bold text-emerald-950 flex items-center gap-2 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 bg-rose-100/90 border-2 border-rose-800 rounded-xl text-xs font-bold text-rose-950 animate-fade-in">
              {errorMsg}
            </div>
          )}
        </div>

        {/* ── TAB 1: TEACHER LOGIN ── */}
        {activeTab === "LOGIN" && (
          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4 overflow-y-auto">
            <div>
              <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                Select Registered Board / University *
              </label>
              <select
                value={loginBoardId}
                onChange={(e) => setLoginBoardId(e.target.value)}
                className="w-full text-xs font-bold p-3 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
              >
                {boardOptions.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.state})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Class / Semester Level *
                </label>
                <select
                  value={loginCourse}
                  onChange={(e) => setLoginCourse(e.target.value)}
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
                >
                  {COURSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Assigned Subject *
                </label>
                <select
                  value={loginSubject}
                  onChange={(e) => setLoginSubject(e.target.value)}
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
                >
                  {RGPV_SUBJECTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Teacher / Examiner Name *
                </label>
                <input
                  type="text"
                  required
                  value={loginTeacherName}
                  onChange={(e) => setLoginTeacherName(e.target.value)}
                  placeholder="e.g. Prof. Alok Tiwari"
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Faculty Email / Employee Code
                </label>
                <input
                  type="text"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="e.g. alok.tiwari@uitrgpv.ac.in"
                  className="w-full text-xs font-medium p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
                />
              </div>
            </div>

            <div className="p-3 bg-indigo-50/90 rounded-xl border-2 border-indigo-900/40 text-xs text-indigo-950 font-medium">
              <span className="font-bold block mb-0.5">📌 Active Teacher Evaluation Bundle:</span>
              Logging in gives access to the checking desk for <span className="font-bold">{loginSubject}</span> ({loginCourse}) with AI-assisted handwriting parsing and step-wise rubric evaluation.
            </div>

            {/* Footer Buttons */}
            <div className="pt-3 border-t-2 border-stone-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveTab("REGISTER")}
                className="text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
              >
                Need to register as new evaluator? Register here &rarr;
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 text-xs font-bold text-stone-600 hover:text-stone-900 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <span>{isSubmitting ? "Logging in..." : "Login to Evaluation Desk"}</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          </form>
        )}

        {/* ── TAB 2: REGISTER AS NEW TEACHER ── */}
        {activeTab === "REGISTER" && (
          <form onSubmit={handleRegisterSubmit} className="p-6 space-y-4 overflow-y-auto">
            <div>
              <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                Appointing Board / University *
              </label>
              <select
                value={regBoardId}
                onChange={(e) => setRegBoardId(e.target.value)}
                className="w-full text-xs font-bold p-3 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
              >
                {boardOptions.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.state})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Prof. Deepak Agarwal"
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Designation
                </label>
                <input
                  type="text"
                  value={regDesignation}
                  onChange={(e) => setRegDesignation(e.target.value)}
                  placeholder="e.g. Senior Evaluator / Associate Professor"
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Department / Specialization
                </label>
                <input
                  type="text"
                  value={regDepartment}
                  onChange={(e) => setRegDepartment(e.target.value)}
                  placeholder="e.g. Computer Science & Engineering"
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Assigned Course / Semester
                </label>
                <select
                  value={regCourse}
                  onChange={(e) => setRegCourse(e.target.value)}
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
                >
                  {COURSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Assigned Subject
                </label>
                <select
                  value={regSubject}
                  onChange={(e) => setRegSubject(e.target.value)}
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
                >
                  {RGPV_SUBJECTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Allocated Script Bundle Quota
                </label>
                <input
                  type="number"
                  value={regQuota}
                  onChange={(e) => setRegQuota(Number(e.target.value))}
                  placeholder="800"
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                Faculty Email (Optional)
              </label>
              <input
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="faculty@college.ac.in"
                className="w-full text-xs font-medium p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none text-stone-900"
              />
            </div>

            {/* Footer Buttons */}
            <div className="pt-3 border-t-2 border-stone-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveTab("LOGIN")}
                className="text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
              >
                Already appointed? Switch to Teacher Login &rarr;
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 text-xs font-bold text-stone-600 hover:text-stone-900 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <span>{isSubmitting ? "Registering..." : "Register & Open Evaluation Desk"}</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
