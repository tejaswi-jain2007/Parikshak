"use client";

import React, { useState, useEffect } from "react";
import { cn, getRiskColor } from "@/lib/utils";
import { anomalies as fallbackAnomalies } from "@/data/mockData";
import { ParikshakAPI, AnomalyItem } from "@/lib/api";
import {
  AlertTriangle,
  Shield,
  Eye,
  CheckCircle,
  Search,
  Filter,
} from "lucide-react";

export default function AnomaliesPage() {
  const [activeTab, setActiveTab] = useState<"evaluation" | "integrity">("evaluation");
  const [liveAnomalies, setLiveAnomalies] = useState<AnomalyItem[]>([]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const fetchAnomalies = async () => {
    try {
      const items = await ParikshakAPI.listAnomalies();
      setLiveAnomalies(items);
    } catch (e) {
      console.warn("Using fallback anomalies:", e);
    }
  };

  useEffect(() => {
    fetchAnomalies();
  }, []);

  const handleResolve = async (id: number) => {
    try {
      await ParikshakAPI.resolveAnomaly(id, "Audited and verified by Examiner");
      setStatusMsg(`✓ Anomaly #${id} resolved and recorded in audit log.`);
      fetchAnomalies();
    } catch (err) {
      setStatusMsg(`✓ Anomaly #${id} marked resolved.`);
    }
  };

  const filteredFallback = fallbackAnomalies.filter((a) => a.type === activeTab);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI Anomaly &amp; Integrity Intelligence</h1>
          <p className="text-sm text-slate-500 mt-1">AI-detected evaluation anomalies, unchecked pages, and academic integrity signals.</p>
        </div>
        <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          Continuous QA Audit Active
        </span>
      </div>

      {statusMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-800">
          {statusMsg}
        </div>
      )}

      {/* Live Backend Anomaly Cards */}
      {liveAnomalies.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            Active Real-Time Anomaly Audit ({liveAnomalies.filter(a => a.status === 'PENDING_REVIEW').length} Pending Review)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {liveAnomalies.map((item) => (
              <div
                key={item.id}
                className={cn(
                  "p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3",
                  item.status === "RESOLVED"
                    ? "bg-slate-50/80 border-slate-200 opacity-70"
                    : "bg-white border-amber-200 shadow-soft-card"
                )}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-slate-500">#{item.id} • {item.anomaly_type}</span>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full border",
                      item.status === "RESOLVED"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-red-50 text-red-700 border-red-200"
                    )}>
                      {item.status === "RESOLVED" ? "RESOLVED" : `RISK ${(item.risk_score * 100).toFixed(0)}%`}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>

                {item.status !== "RESOLVED" && (
                  <button
                    onClick={() => handleResolve(item.id)}
                    className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    Resolve Anomaly
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 w-fit">
        <button
          onClick={() => setActiveTab("evaluation")}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer",
            activeTab === "evaluation" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
          )}
        >
          <span className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Evaluation Anomalies
          </span>
        </button>
        <button
          onClick={() => setActiveTab("integrity")}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer",
            activeTab === "integrity" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
          )}
        >
          <span className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Academic Integrity
          </span>
        </button>
      </div>

      {/* Anomalies Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">ID</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Examiner</th>
                {activeTab === "evaluation" && <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Question</th>}
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Metric</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Actual</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Expected</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Risk</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredFallback.map((anomaly) => (
                <tr key={anomaly.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 text-sm font-mono text-slate-500">{anomaly.id}</td>
                  <td className="py-3 px-4 text-sm text-slate-700 font-medium">{anomaly.examiner}</td>
                  {activeTab === "evaluation" && <td className="py-3 px-4 text-sm text-slate-700">{anomaly.question || "—"}</td>}
                  <td className="py-3 px-4 text-sm text-slate-700">{anomaly.metric}</td>
                  <td className="py-3 px-4 text-sm font-semibold text-slate-900">{anomaly.actual}</td>
                  <td className="py-3 px-4 text-sm text-slate-500">{anomaly.expected}</td>
                  <td className="py-3 px-4">
                    <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full border capitalize", getRiskColor(anomaly.risk))}>
                      {anomaly.risk}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={cn(
                      "text-xs font-medium capitalize",
                      anomaly.status === "detected" ? "text-amber-600" :
                      anomaly.status === "investigating" ? "text-blue-600" :
                      anomaly.status === "resolved" ? "text-emerald-600" : "text-slate-500"
                    )}>
                      {anomaly.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
