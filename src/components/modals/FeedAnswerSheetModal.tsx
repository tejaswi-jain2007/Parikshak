"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { ParikshakAPI, AnswerSheetItem } from "@/lib/api";
import {
  FileText,
  Upload,
  CheckCircle2,
  X,
  AlertCircle,
  Sparkles,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  PlusCircle,
  Award,
  BookOpen,
  CheckCheck,
  Check,
  Loader2
} from "lucide-react";

interface FeedAnswerSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeExamCode?: string;
  activeSubject?: string;
  onSuccess: (newSheet: AnswerSheetItem) => void;
}

export default function FeedAnswerSheetModal({
  isOpen,
  onClose,
  activeExamCode,
  activeSubject,
  onSuccess,
}: FeedAnswerSheetModalProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"upload" | "quick">("quick");
  const [studentId, setStudentId] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [feedingCandidateId, setFeedingCandidateId] = useState<string | null>(null);
  const [recentlyFedIds, setRecentlyFedIds] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setErrorMsg(null);
    }
  };

  const handleCustomUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setErrorMsg("Kripya ek handwritten answer sheet file (.pdf ya image) select karein!");
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      if (activeExamCode) {
        formData.append("exam_code", activeExamCode);
      }
      if (studentId.trim()) {
        formData.append("student_id", studentId.trim());
      }

      const res = await ParikshakAPI.uploadAnswerSheetFile(formData);

      const newSheetItem: AnswerSheetItem = {
        id: `SHEET-${String(res.db_id || res.sheet_id || 99).padStart(4, "0")}`,
        db_id: res.db_id || res.sheet_id,
        student_id: res.student_id,
        file_name: res.file_name || selectedFile.name,
        pdf_url: res.pdf_url || `/api/v1/exams/sheets/${res.db_id || res.sheet_id}/pdf`,
        score: 0,
        max_score: 70.0,
        status: "QUEUED",
        confidence: 95.0,
        created_at: new Date().toISOString().replace("T", " ").slice(0, 16)
      };

      setSuccessMsg(`✓ Student ${res.student_id} handwritten answer sheet uploaded successfully!`);
      onSuccess(newSheetItem);
      setTimeout(() => {
        onClose();
      }, 1200);
    } catch (err: any) {
      setErrorMsg(err.message || "Upload failed. Please check file format.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleQuickFeed = async (candidateId: string, candidateName: string) => {
    setFeedingCandidateId(candidateId);
    setIsProcessing(true);
    setErrorMsg(null);
    setSuccessMsg(null);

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

      setRecentlyFedIds((prev) => (prev.includes(candidateId) ? prev : [...prev, candidateId]));
      setSuccessMsg(`✓ Authentic handwritten booklet for ${candidateName} (${candidateId}) successfully fed!`);
      onSuccess(newSheetItem);

      setTimeout(() => {
        onClose();
      }, 1200);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to feed sample candidate booklet.");
    } finally {
      setIsProcessing(false);
      setFeedingCandidateId(null);
    }
  };

  const sampleCandidates = [
    { id: "0101CS211050", name: "Kavita Sen", desc: "5-page handwritten script: Raft Invariants & CAP proof", badge: "A Grade" },
    { id: "0101CS211051", name: "Deepak Verma", desc: "5-page handwritten script: PACELC & Type-1 Hypervisors", badge: "B+ Grade" },
    { id: "0101CS211052", name: "Ananya Mishra", desc: "5-page handwritten script: MapReduce flow & DataNodes", badge: "A+ Grade" },
    { id: "0101CS211053", name: "Rajesh Kumar", desc: "5-page handwritten script: Kubernetes cluster & etcd architecture", badge: "A Grade" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fade-in">
      <div className="ruled-paper rounded-2xl border-2 border-stone-800 shadow-[8px_8px_0px_0px_rgba(28,25,23,0.9)] w-full max-w-2xl max-h-[92vh] overflow-y-auto relative">
        {/* Washi Tapes */}
        <div className="washi-tape washi-tape-yellow absolute -top-3 left-10 w-28 h-5 rotate-[-2deg] pointer-events-none" />
        <div className="washi-tape washi-tape-blue absolute -top-3 right-10 w-24 h-5 rotate-[2deg] pointer-events-none" />

        {/* Header */}
        <div className="p-6 border-b-2 border-stone-800 flex items-center justify-between sticky top-0 bg-[#fefae0] z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 border-2 border-stone-900 flex items-center justify-center text-stone-950 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)]">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[9px] bg-amber-300 text-stone-900 px-1.5 py-0.2 rounded border border-stone-800">
                  EVALUATION FEEDER
                </span>
                <span className="text-xs font-mono font-bold text-stone-700">
                  {activeExamCode || "EXAM"} • {activeSubject || "Subject"}
                </span>
              </div>
              <h2 className="text-base font-black text-stone-900 tracking-tight">
                Feed Student Answer Sheet (उत्तर पुस्तिका फ़ीड करें)
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200 border border-transparent hover:border-stone-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 pb-1 border-b border-stone-300 flex items-center gap-3 bg-[#fdfbf7]">
          <button
            type="button"
            onClick={() => setActiveTab("upload")}
            className={cn(
              "px-4 py-2 text-xs font-black rounded-lg border-2 transition cursor-pointer flex items-center gap-1.5",
              activeTab === "upload"
                ? "bg-stone-900 text-amber-300 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]"
                : "bg-white text-stone-700 border-stone-300 hover:border-stone-800"
            )}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Handwritten File (PDF / Image)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("quick")}
            className={cn(
              "px-4 py-2 text-xs font-black rounded-lg border-2 transition cursor-pointer flex items-center gap-1.5",
              activeTab === "quick"
                ? "bg-amber-400 text-stone-950 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]"
                : "bg-white text-stone-700 border-stone-300 hover:border-stone-800"
            )}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Quick Feed Handwritten Booklet</span>
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5 bg-[#fdfbf7]">
          {errorMsg && (
            <div className="p-3 bg-red-100 border-2 border-red-600 rounded-xl text-red-900 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-100 border-2 border-emerald-700 rounded-xl text-emerald-950 text-xs font-extrabold flex flex-wrap items-center justify-between gap-2 animate-fade-in">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{successMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  router.push("/evaluation");
                }}
                className="px-2.5 py-1 bg-emerald-800 hover:bg-emerald-900 text-white text-[11px] font-black rounded-lg transition shrink-0 flex items-center gap-1 cursor-pointer"
              >
                <span>Grade Now in Workspace</span>
                <ArrowRight className="w-3 h-3 text-white" />
              </button>
            </div>
          )}

          {activeTab === "upload" ? (
            <form onSubmit={handleCustomUpload} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-stone-800 uppercase tracking-wider mb-1">
                  Candidate Roll Number / Student ID (Optional)
                </label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="e.g. 0101CS211050 or STU-8842 (Auto-generated if empty)"
                  className="w-full px-3.5 py-2.5 bg-white border-2 border-stone-800 rounded-xl text-xs font-bold text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]"
                />
                <p className="text-[11px] text-stone-500 mt-1 font-medium">
                  Leave empty to let PARIKSHAK generate an anonymous candidate roll number automatically.
                </p>
              </div>

              <div>
                <label className="block text-xs font-black text-stone-800 uppercase tracking-wider mb-1">
                  Handwritten Answer Sheet Scan File (PDF / Image) *
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={cn(
                    "border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition flex flex-col items-center justify-center gap-2",
                    selectedFile
                      ? "border-emerald-600 bg-emerald-50/60"
                      : "border-stone-400 hover:border-stone-800 bg-stone-50 hover:bg-amber-50/40"
                  )}
                >
                  <div className="w-12 h-12 rounded-xl bg-white border-2 border-stone-800 flex items-center justify-center text-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]">
                    {selectedFile ? (
                      <CheckCheck className="w-6 h-6 text-emerald-600" />
                    ) : (
                      <Upload className="w-6 h-6 text-amber-500" />
                    )}
                  </div>
                  {selectedFile ? (
                    <div>
                      <p className="text-xs font-black text-emerald-900">
                        {selectedFile.name}
                      </p>
                      <p className="text-[11px] text-emerald-700 font-medium">
                        {(selectedFile.size / 1024).toFixed(1)} KB • Click to change file
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-bold text-stone-800">
                        Click or drag candidate handwritten script here
                      </p>
                      <p className="text-[10px] text-stone-500 mt-0.5">
                        Accepts multi-page booklets (.PDF) or camera scan photos (.JPG, .PNG)
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-300 text-[11px] text-stone-700 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Strict Authentic Mode:</strong> Each fed student answersheet is permanently linked to the active examination queue with real multi-page rendering and step-wise AI scoring.
                </span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-stone-700 hover:bg-stone-200 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isProcessing || !selectedFile}
                  className="px-5 py-2.5 rounded-xl text-xs font-black bg-stone-900 hover:bg-stone-800 text-amber-300 border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] disabled:opacity-50 transition cursor-pointer flex items-center gap-2 hover:translate-x-0.5 hover:translate-y-0.5"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-amber-300 border-t-transparent rounded-full animate-spin" />
                      <span>Feeding &amp; Processing Script...</span>
                    </>
                  ) : (
                    <>
                      <PlusCircle className="w-4 h-4" />
                      <span>Feed &amp; Start Evaluation</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-stone-600 font-medium">
                Select an authentic multi-page handwritten student booklet from the university candidate pool to feed into this session:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sampleCandidates.map((c) => (
                  <div
                    key={c.id}
                    className="p-3.5 rounded-xl bg-white border-2 border-stone-800 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.8)] hover:border-amber-500 transition space-y-2 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-black text-xs text-stone-900">
                          {c.id}
                        </span>
                        <span className="text-[10px] font-pixel bg-amber-100 text-stone-900 px-1.5 py-0.5 rounded border border-amber-400">
                          {c.badge}
                        </span>
                      </div>
                      <h4 className="text-xs font-black text-stone-800 mt-0.5">{c.name}</h4>
                      <p className="text-[10px] text-stone-500 mt-1 leading-snug">{c.desc}</p>
                    </div>

                    {feedingCandidateId === c.id ? (
                      <button
                        type="button"
                        disabled
                        className="w-full py-2 bg-amber-200 text-stone-900 font-black text-xs rounded-lg border-2 border-stone-800 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] flex items-center justify-center gap-2 cursor-wait"
                      >
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-stone-900" />
                        <span>Feeding {c.name}&apos;s Booklet...</span>
                      </button>
                    ) : recentlyFedIds.includes(c.id) ? (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          router.push("/evaluation");
                        }}
                        className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs rounded-lg border-2 border-stone-950 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] transition cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span>Fed! Open &amp; Grade Now →</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={isProcessing}
                        onClick={() => handleQuickFeed(c.id, c.name)}
                        className="w-full py-2 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-stone-950 font-black text-xs rounded-lg border-2 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] transition cursor-pointer flex items-center justify-center gap-1.5 hover:translate-x-0.5 hover:translate-y-0.5"
                      >
                        <Zap className="w-3.5 h-3.5 text-stone-950 fill-stone-950" />
                        <span>Feed {c.name}&apos;s Booklet</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-stone-700 hover:bg-stone-200 transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
