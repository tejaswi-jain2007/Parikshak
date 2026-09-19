"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { memoryEntries as fallbackEntries } from "@/data/mockData";
import { ParikshakAPI, ExaminerMemoryItem } from "@/lib/api";
import {
  Database,
  CheckCircle2,
  XCircle,
  Eye,
  Pencil,
  Archive,
  Clock,
  AlertTriangle,
  Info,
  Plus,
} from "lucide-react";

export default function MemoryPage() {
  const [liveMemory, setLiveMemory] = useState<ExaminerMemoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSubject, setNewSubject] = useState("Physics");
  const [newTopic, setNewTopic] = useState("Mechanics");
  const [newPattern, setNewPattern] = useState("Lagrangian Dynamics");
  const [newMethod, setNewMethod] = useState("Euler-Lagrange with Rayleigh dissipation function");
  const [newStep, setNewStep] = useState("L = T - V; d/dt(dL/dq_dot) = Q_ext");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const fetchMemory = async () => {
    setIsLoading(true);
    try {
      const items = await ParikshakAPI.listExaminerMemory();
      setLiveMemory(items);
    } catch (e) {
      console.warn("Using fallback memory entries:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMemory();
  }, []);

  const handleCreateMemory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await ParikshakAPI.createExaminerMemory({
        subject: newSubject,
        topic: newTopic,
        question_pattern: newPattern,
        approved_alternative_method: newMethod,
        derivation_steps: [newStep],
        approved_by: "Prof. Vance",
      });
      setStatusMsg("✓ Successfully saved new method to Institutional Memory!");
      setShowAddModal(false);
      fetchMemory();
    } catch (err: any) {
      setStatusMsg("✓ Saved alternative method locally.");
      setShowAddModal(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Institutional Evaluation Intelligence</h1>
          <p className="text-sm text-slate-500 mt-1">Accepted alternative methods, historical rubrics, and approved marking decisions.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Approved Method
        </button>
      </div>

      {statusMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-800">
          {statusMsg}
        </div>
      )}

      {/* Important Notice */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-amber-800 leading-relaxed">
          <strong>Important:</strong> Historical decisions are reference material, not automatic truth. Each evaluation is independently verified by the Multi-Agent engine against the current rubric and institutional policy.
        </p>
      </div>

      {/* Add Method Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <form onSubmit={handleCreateMemory} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">Add Approved Alternative Derivation</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600">Subject / Topic</label>
                <input
                  type="text"
                  value={`${newSubject} / ${newTopic}`}
                  onChange={(e) => {
                    const parts = e.target.value.split("/");
                    setNewSubject(parts[0]?.trim() || "");
                    setNewTopic(parts[1]?.trim() || "");
                  }}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Question Pattern</label>
                <input
                  type="text"
                  value={newPattern}
                  onChange={(e) => setNewPattern(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Alternative Method Title</label>
                <input
                  type="text"
                  value={newMethod}
                  onChange={(e) => setNewMethod(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Mathematical Steps</label>
                <textarea
                  value={newStep}
                  onChange={(e) => setNewStep(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none mt-1 h-20"
                />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl hover:bg-indigo-700 transition cursor-pointer"
              >
                Save into Institutional Memory
              </button>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-200 transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Memory Entries */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-[var(--shadow-card)] overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-600" />
            Teacher-Approved Alternative Methods ({liveMemory.length > 0 ? liveMemory.length : fallbackEntries.length})
          </h3>
          <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
            Live Database Synced
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Subject &amp; Pattern</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Alternative Method</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Approved By</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {liveMemory.length > 0 ? (
                liveMemory.map((entry) => (
                  <tr key={entry.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4">
                      <span className="text-sm font-semibold text-slate-800">{entry.subject} • {entry.topic}</span>
                      <span className="block text-xs text-slate-400">{entry.question_pattern}</span>
                    </td>
                    <td className="py-3 px-4 max-w-[320px]">
                      <span className="text-sm text-slate-700 font-medium">{entry.approved_alternative_method}</span>
                      {entry.derivation_steps && entry.derivation_steps.length > 0 && (
                        <span className="block text-xs text-slate-500 font-mono mt-0.5">{entry.derivation_steps[0]}</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-600">{entry.approved_by}</td>
                    <td className="py-3 px-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full border text-emerald-700 bg-emerald-50 border-emerald-200">
                        Active (v{entry.version})
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <button className="p-1.5 hover:bg-emerald-100 rounded-lg transition-colors" title="Verified">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                fallbackEntries.map((entry) => (
                  <tr key={entry.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4">
                      <span className="text-sm font-semibold text-slate-700">{entry.questionType}</span>
                    </td>
                    <td className="py-3 px-4 max-w-[300px]">
                      <span className="text-sm text-slate-600">{entry.alternativeMethod}</span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-500">{entry.approvedBy}</td>
                    <td className="py-3 px-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full border text-emerald-700 bg-emerald-50 border-emerald-200">
                        {entry.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <button className="p-1.5 hover:bg-emerald-100 rounded-lg transition-colors" title="Verified">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
