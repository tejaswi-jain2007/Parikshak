"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ParikshakAPI, ExaminationItem } from "@/lib/api";
import {
  FileText,
  ChevronRight,
  Clock,
  CheckCircle2,
  Loader2,
  Settings,
  Plus,
  RefreshCw,
  FolderKanban,
  BookOpen,
  Sparkles,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export default function ExaminationsPage() {
  const [exams, setExams] = useState<ExaminationItem[]>([]);
  const [activeExam, setActiveExam] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showNewModal, setShowNewModal] = useState(false);
  const [newCode, setNewCode] = useState("MATH-201");
  const [newTitle, setNewTitle] = useState("Calculus & Differential Equations");
  const [newSubject, setNewSubject] = useState("Mathematics");
  const [newMarks, setNewMarks] = useState(100);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [list, active] = await Promise.all([
        ParikshakAPI.listExams().catch(() => []),
        ParikshakAPI.getActiveExam().catch(() => null)
      ]);
      setExams(list);
      setActiveExam(active);
    } catch (e) {
      console.warn("Examinations load error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: ExaminationItem = {
      id: exams.length + 1,
      code: newCode,
      title: newTitle,
      subject: newSubject,
      total_sheets: 0,
      evaluated_count: 0,
      status: "SETUP"
    };
    setExams([newEntry, ...exams]);
    setShowNewModal(false);
    setStatusMsg(`✓ Examination session '${newCode}: ${newTitle}' initialized successfully!`);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-indigo-600" />
            Examination Sessions &amp; Batch Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">Manage institutional examination sessions, question paper attachments, and batch quotas.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowNewModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Examination Session</span>
          </button>
          <button
            onClick={loadData}
            className="p-2 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 shadow-2xs transition"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-800 flex items-center justify-between">
          <span>{statusMsg}</span>
          <button onClick={() => setStatusMsg(null)} className="text-emerald-700 hover:text-emerald-900 font-bold ml-2">✕</button>
        </div>
      )}

      {/* Active Examination Highlight */}
      {activeExam && activeExam.exam_code && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-900 via-indigo-950 to-slate-900 text-white shadow-md space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                ACTIVE LIVE SESSION
              </span>
              <span className="text-xs font-mono text-purple-300">{activeExam.exam_code}</span>
            </div>
            <Link
              href="/evaluation"
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white text-slate-900 font-bold text-xs rounded-lg hover:bg-slate-100 transition shadow-xs"
            >
              <span>Open Evaluation Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">{activeExam.title || `${activeExam.subject} Examination`}</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Subject: {activeExam.subject} • {activeExam.total_sheets} Total Uploaded Scripts • {activeExam.evaluated_count} Evaluated
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10 text-xs">
            <span className="text-slate-300">Question Paper: {activeExam.has_question_paper ? "✓ Attached" : "Pending"}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-300">Answer Key: {activeExam.has_answer_key ? "✓ Locked" : "Pending"}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-300">Answer Sheets: {activeExam.has_answer_sheets ? `✓ ${activeExam.total_sheets} Uploaded` : "0 Uploaded"}</span>
          </div>
        </div>
      )}

      {/* Examinations List */}
      <div className="space-y-4">
        {exams.map((examItem) => {
          const evalPct = examItem.total_sheets > 0 ? Math.round((examItem.evaluated_count / examItem.total_sheets) * 100) : 0;
          return (
            <div key={examItem.id} className="bg-white rounded-2xl border border-slate-200 shadow-soft-card p-5 hover:shadow-hover-card transition">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-md">
                      {examItem.code}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{examItem.subject}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{examItem.title}</h3>
                  <p className="text-xs text-slate-500">
                    {examItem.evaluated_count} / {examItem.total_sheets} answer sheets evaluated
                  </p>

                  {examItem.total_sheets > 0 && (
                    <div className="pt-1">
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden w-56">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full transition-all duration-700"
                          style={{ width: `${evalPct}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-indigo-600 font-bold mt-1">
                        {evalPct}% completed
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-xs font-bold px-3 py-1 rounded-full border capitalize",
                    examItem.status === "COMPLETED" ? "text-emerald-700 bg-emerald-50 border-emerald-200" :
                    examItem.status === "IN_PROGRESS" ? "text-blue-700 bg-blue-50 border-blue-200" :
                    "text-amber-700 bg-amber-50 border-amber-200"
                  )}>
                    {examItem.status}
                  </span>
                  <Link
                    href="/evaluation"
                    className="p-2 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-xl transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* New Exam Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <form onSubmit={handleCreateExam} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-600" />
                Initialize New Examination Session
              </h3>
              <button type="button" onClick={() => setShowNewModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Examination Code</label>
              <input
                required
                type="text"
                placeholder="e.g. MATH-201"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Examination Title</label>
              <input
                required
                type="text"
                placeholder="e.g. Calculus & Differential Equations"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Subject</label>
                <input
                  required
                  type="text"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Total Max Marks</label>
                <input
                  type="number"
                  value={newMarks}
                  onChange={(e) => setNewMarks(parseInt(e.target.value) || 100)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs"
              >
                Create Session
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
