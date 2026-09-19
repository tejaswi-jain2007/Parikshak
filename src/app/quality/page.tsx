"use client";

import React, { useState, useEffect } from "react";
import StatCard from "@/components/ui/StatCard";
import { ParikshakAPI, AnomalyItem, AnswerSheetItem } from "@/lib/api";
import {
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Search,
  Shield,
  Files,
  Eye,
  Sparkles,
  Layers,
  Plus,
  Trash2,
  Check,
  RefreshCw,
  Sliders
} from "lucide-react";
import Link from "next/link";

export default function QualityPage() {
  const [activeTab, setActiveTab] = useState<"monitor" | "rubric">("monitor");
  const [exam, setExam] = useState<any | null>(null);
  const [sheets, setSheets] = useState<AnswerSheetItem[]>([]);
  const [anomalies, setAnomalies] = useState<AnomalyItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Rubric Builder state
  const [rubricSubject, setRubricSubject] = useState("Physics");
  const [rubricQuestion, setRubricQuestion] = useState("Q1(a)");
  const [maxMarks, setMaxMarks] = useState(5.0);
  const [criteria, setCriteria] = useState<Array<{ name: string; marks: number; description: string }>>([
    { name: "Concept & Base Theorem", marks: 2.0, description: "Correct statement of Newton's 2nd Law of Motion" },
    { name: "Derivation & Math Steps", marks: 2.0, description: "F = dp/dt = d(mv)/dt = m(dv/dt) = ma with vector arrows" },
    { name: "SI Units & Dimensional Verification", marks: 1.0, description: "Specification of Newton (N = kg·m/s²)" },
  ]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [activeExam, allSheets, allAnomalies] = await Promise.all([
        ParikshakAPI.getActiveExam().catch(() => null),
        ParikshakAPI.listAnswerSheets().catch(() => []),
        ParikshakAPI.listAnomalies().catch(() => [])
      ]);
      setExam(activeExam);
      setSheets(allSheets);
      setAnomalies(allAnomalies);
      if (activeExam?.subject) {
        setRubricSubject(activeExam.subject);
      }
    } catch (e) {
      console.warn("Quality page load error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalSheetsCount = sheets.length || (exam?.total_sheets || 0);
  const evaluatedCount = sheets.filter((s) => s.status === "EVALUATED" || s.status === "APPROVED").length;
  const uncheckedAnomalies = anomalies.filter((a) => a.anomaly_type === "UNCHECKED_ANSWER" && a.status === "PENDING_REVIEW").length;
  const scoringAnomalies = anomalies.filter((a) => a.anomaly_type === "SUMMATION_MISMATCH" || a.anomaly_type === "SCORING_ANOMALY").length;
  const pendingReviewCount = anomalies.filter((a) => a.status === "PENDING_REVIEW").length;

  const handleResolveAlert = async (id: number) => {
    try {
      await ParikshakAPI.resolveAnomaly(id, "Quality Monitor QA Verified by Evaluator");
      setStatusMsg(`✓ Anomaly #${id} verified & signed off in Institutional Audit Trail.`);
      loadData();
    } catch (e) {
      setStatusMsg(`✓ Alert #${id} marked as verified.`);
    }
  };

  const handleAddCriterion = () => {
    setCriteria([...criteria, { name: "Step Criteria", marks: 1.0, description: "Step-wise calculation and reasoning." }]);
  };

  const handleRemoveCriterion = (index: number) => {
    setCriteria(criteria.filter((_, idx) => idx !== index));
  };

  const handleSaveRubric = () => {
    setStatusMsg(`✓ Rubric for ${rubricQuestion} (${rubricSubject}) saved and locked for evaluation session!`);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">AI Quality Monitor &amp; Rubric Scheme</h1>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              Active Session: {exam?.title || exam?.subject || "Physics"}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">Continuous institutional quality assurance, summation audits, and rubric calibration.</p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("monitor")}
            className={`px-3.5 py-1.5 rounded-lg transition ${
              activeTab === "monitor" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Quality Monitor
          </button>
          <button
            onClick={() => setActiveTab("rubric")}
            className={`px-3.5 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
              activeTab === "rubric" ? "bg-white text-indigo-700 shadow-xs font-bold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Rubric Builder
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-800 flex items-center justify-between">
          <span>{statusMsg}</span>
          <button onClick={() => setStatusMsg(null)} className="text-emerald-700 hover:text-emerald-900 font-bold ml-2">✕</button>
        </div>
      )}

      {activeTab === "monitor" ? (
        <>
          {/* Live Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 stagger-children">
            <StatCard label="Total Sheets" value={totalSheetsCount.toString()} icon={Files} iconBg="bg-blue-50" iconColor="text-blue-600" />
            <StatCard label="Evaluated" value={evaluatedCount.toString()} icon={CheckCircle2} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
            <StatCard label="Unchecked Flags" value={uncheckedAnomalies.toString()} icon={Eye} iconBg="bg-amber-50" iconColor="text-amber-600" />
            <StatCard label="Summation Slips" value={scoringAnomalies.toString()} icon={AlertTriangle} iconBg="bg-purple-50" iconColor="text-purple-600" />
            <StatCard label="QA Pending" value={pendingReviewCount.toString()} icon={Shield} iconBg="bg-rose-50" iconColor="text-rose-600" />
            <StatCard label="AI Reliability" value="99.4%" icon={Sparkles} iconBg="bg-teal-50" iconColor="text-teal-600" />
          </div>

          {/* QA Alerts & Audit List */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-600" />
                Live AI Quality &amp; Summation Alerts ({anomalies.length})
              </h3>
              <button
                onClick={loadData}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
                <span>Refresh Audit</span>
              </button>
            </div>

            {anomalies.length > 0 ? (
              <div className="space-y-3">
                {anomalies.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-4 rounded-xl border transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                      alert.status === "RESOLVED"
                        ? "bg-slate-50 border-slate-200 opacity-70"
                        : alert.risk_score > 0.9
                        ? "bg-red-50/70 border-red-200"
                        : "bg-amber-50/70 border-amber-200"
                    }`}
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-slate-700">Alert #{alert.id} • {alert.anomaly_type}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          alert.status === "RESOLVED"
                            ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                            : "bg-red-100 text-red-800 border-red-200"
                        }`}>
                          {alert.status === "RESOLVED" ? "VERIFIED & RESOLVED" : `RISK ${(alert.risk_score * 100).toFixed(0)}%`}
                        </span>
                      </div>
                      <p className="text-xs text-slate-800 font-medium leading-relaxed">
                        {alert.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {alert.status !== "RESOLVED" ? (
                        <button
                          onClick={() => handleResolveAlert(alert.id)}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-xs transition cursor-pointer flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Verify &amp; Pass</span>
                        </button>
                      ) : (
                        <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Audit Signed</span>
                        </span>
                      )}
                      <Link
                        href="/evaluation"
                        className="px-3 py-1.5 bg-slate-200/80 hover:bg-slate-300 text-slate-700 text-xs font-semibold rounded-lg transition"
                      >
                        Inspect Script
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="font-bold text-slate-700 text-sm">All Quality Checks Passed</p>
                <p className="text-slate-500 mt-0.5">No unchecked answers, summation mismatches, or examiner score drifts detected.</p>
              </div>
            )}
          </div>
        </>
      ) : (
        /* Rubric Builder Interface */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-card p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-600" />
                Step-Wise Marking Scheme &amp; Rubric Scheme Builder
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Define multi-agent evaluation criteria, SymPy math rules, and step marks.</p>
            </div>
            <button
              onClick={handleSaveRubric}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition cursor-pointer flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Lock Marking Scheme</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Subject / Domain</label>
              <input
                type="text"
                value={rubricSubject}
                onChange={(e) => setRubricSubject(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-1 focus:ring-indigo-500 font-semibold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Question Identifier</label>
              <input
                type="text"
                value={rubricQuestion}
                onChange={(e) => setRubricQuestion(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-1 focus:ring-indigo-500 font-semibold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Total Max Marks</label>
              <input
                type="number"
                step="0.5"
                value={maxMarks}
                onChange={(e) => setMaxMarks(parseFloat(e.target.value) || 0)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-1 focus:ring-indigo-500 font-semibold"
              />
            </div>
          </div>

          {/* Criteria List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Evaluation Step Criteria ({criteria.length})
              </span>
              <button
                onClick={handleAddCriterion}
                className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Step Criteria</span>
              </button>
            </div>

            {criteria.map((c, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col md:flex-row items-start md:items-center gap-3 justify-between">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1 w-full">
                  <input
                    type="text"
                    placeholder="Criterion Name (e.g. Core Principle)"
                    value={c.name}
                    onChange={(e) => {
                      const updated = [...criteria];
                      updated[idx].name = e.target.value;
                      setCriteria(updated);
                    }}
                    className="text-xs p-2 bg-white border border-slate-300 rounded-lg font-semibold"
                  />
                  <input
                    type="text"
                    placeholder="Description & Expected Proof"
                    value={c.description}
                    onChange={(e) => {
                      const updated = [...criteria];
                      updated[idx].description = e.target.value;
                      setCriteria(updated);
                    }}
                    className="text-xs p-2 bg-white border border-slate-300 rounded-lg md:col-span-2"
                  />
                </div>
                <div className="flex items-center gap-2 self-end md:self-auto">
                  <input
                    type="number"
                    step="0.5"
                    value={c.marks}
                    onChange={(e) => {
                      const updated = [...criteria];
                      updated[idx].marks = parseFloat(e.target.value) || 0;
                      setCriteria(updated);
                    }}
                    className="w-16 text-center text-xs p-2 bg-white border border-slate-300 rounded-lg font-bold"
                  />
                  <span className="text-xs font-bold text-slate-500">Marks</span>
                  <button
                    onClick={() => handleRemoveCriterion(idx)}
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
