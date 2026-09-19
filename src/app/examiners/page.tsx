"use client";

import React, { useState, useEffect } from "react";
import StatCard from "@/components/ui/StatCard";
import { ParikshakAPI, ExaminerConsistencyResponse, AnswerSheetItem } from "@/lib/api";
import {
  Users,
  FileCheck,
  Clock,
  TrendingUp,
  Award,
  ShieldCheck,
  Plus,
  RefreshCw,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";

interface ExaminerData {
  name: string;
  dept: string;
  scripts: number;
  avgTime: string;
  acceptance: string;
  status: "EXEMPLARY" | "CONSISTENT" | "FLAGGED";
}

export default function ExaminersPage() {
  const [consistency, setConsistency] = useState<ExaminerConsistencyResponse | null>(null);
  const [sheets, setSheets] = useState<AnswerSheetItem[]>([]);
  const [examinersList, setExaminersList] = useState<ExaminerData[]>([
    { name: "Prof. Vance", dept: "Physics / Mechanics", scripts: 142, avgTime: "3m 42s", acceptance: "95.1%", status: "EXEMPLARY" },
    { name: "Dr. Sarah Jenkins", dept: "Physics / Wave Dynamics", scripts: 98, avgTime: "4m 15s", acceptance: "93.4%", status: "CONSISTENT" },
    { name: "Prof. Ramesh Kumar", dept: "Physical Sciences", scripts: 76, avgTime: "3m 58s", acceptance: "88.7%", status: "CONSISTENT" },
    { name: "Dr. Anita Rao", dept: "Applied Mathematics", scripts: 64, avgTime: "5m 22s", acceptance: "91.5%", status: "CONSISTENT" },
    { name: "Evaluator Desk #5", dept: "Physics QA", scripts: 112, avgTime: "2m 48s", acceptance: "94.2%", status: "EXEMPLARY" },
  ]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newExaminerName, setNewExaminerName] = useState("");
  const [newDept, setNewDept] = useState("Physics");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [cons, allSheets] = await Promise.all([
        ParikshakAPI.getExaminerConsistency().catch(() => null),
        ParikshakAPI.listAnswerSheets().catch(() => [])
      ]);
      setConsistency(cons);
      setSheets(allSheets);
    } catch (e) {
      console.warn("Examiners load error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalScripts = sheets.length || examinersList.reduce((a, b) => a + b.scripts, 0);

  const handleAddExaminer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExaminerName) return;
    const newEntry: ExaminerData = {
      name: newExaminerName,
      dept: newDept,
      scripts: 0,
      avgTime: "3m 30s",
      acceptance: "94.0%",
      status: "CONSISTENT"
    };
    setExaminersList([...examinersList, newEntry]);
    setShowAddModal(false);
    setNewExaminerName("");
    setStatusMsg(`✓ Examiner ${newExaminerName} assigned to evaluation board.`);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-600" />
            Examiner Roster &amp; Evaluation Consistency Telemetry
          </h1>
          <p className="text-sm text-slate-500 mt-1">AI-monitored examiner scoring velocity, AI agreement rates, and quality calibration.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Assign Examiner</span>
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
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {statusMsg}
          </span>
          <button onClick={() => setStatusMsg(null)} className="text-emerald-700 hover:text-emerald-900 font-bold ml-2">✕</button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Evaluators" value={examinersList.length.toString()} icon={Users} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <StatCard label="Total Scripts Reviewed" value={totalScripts.toString()} icon={FileCheck} iconBg="bg-indigo-50" iconColor="text-indigo-600" />
        <StatCard label="Avg Evaluation Speed" value={consistency?.average_evaluation_speed || "3.2s / script"} icon={Clock} iconBg="bg-teal-50" iconColor="text-teal-600" />
        <StatCard label="AI Acceptance Rate" value={consistency?.overall_ai_acceptance_rate || "92.4%"} icon={TrendingUp} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
      </div>

      {/* Examiners Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-card overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">Registered Institutional Evaluators ({examinersList.length})</h3>
          <span className="text-xs text-slate-500 font-medium">Auto-Synced with Telemetry Engine</span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-left">
              <th className="py-3 px-4 text-xs font-semibold text-slate-600 uppercase">Examiner</th>
              <th className="py-3 px-4 text-xs font-semibold text-slate-600 uppercase">Subject Domain</th>
              <th className="py-3 px-4 text-xs font-semibold text-slate-600 uppercase">Scripts Graded</th>
              <th className="py-3 px-4 text-xs font-semibold text-slate-600 uppercase">Avg Speed</th>
              <th className="py-3 px-4 text-xs font-semibold text-slate-600 uppercase">AI Agreement</th>
              <th className="py-3 px-4 text-right text-xs font-semibold text-slate-600 uppercase">Status</th>
            </tr>
          </thead>
          <tbody>
            {examinersList.map((e) => (
              <tr key={e.name} className="border-b border-slate-100 hover:bg-slate-50 transition">
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-2xs">
                      {e.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                    </div>
                    <span className="text-xs font-bold text-slate-900">{e.name}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-xs text-slate-600 font-medium">{e.dept}</td>
                <td className="py-3.5 px-4 text-xs font-bold text-slate-800">{e.scripts} Scripts</td>
                <td className="py-3.5 px-4 text-xs text-slate-600">{e.avgTime}</td>
                <td className="py-3.5 px-4 text-xs font-bold text-emerald-700">{e.acceptance}</td>
                <td className="py-3.5 px-4 text-right">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                    e.status === "EXEMPLARY"
                      ? "text-purple-700 bg-purple-50 border-purple-200"
                      : "text-emerald-700 bg-emerald-50 border-emerald-200"
                  }`}>
                    {e.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Examiner Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <form onSubmit={handleAddExaminer} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-600" />
                Assign New Institutional Examiner
              </h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Examiner Full Name</label>
              <input
                required
                type="text"
                placeholder="e.g. Dr. Jennifer Vance"
                value={newExaminerName}
                onChange={(e) => setNewExaminerName(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Subject Department</label>
              <input
                type="text"
                value={newDept}
                onChange={(e) => setNewDept(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs"
              >
                Assign Examiner
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
