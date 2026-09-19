"use client";

import React, { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { ParikshakAPI } from "@/lib/api";
import {
  Key,
  Upload,
  CheckCircle2,
  X,
  AlertCircle,
  Sparkles,
  Layers,
  Network,
  Tag,
  FileCheck2,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

interface UploadAnswerKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeExamCode?: string;
  activeSubject?: string;
  onSuccess?: (data: any) => void;
}

export default function UploadAnswerKeyModal({
  isOpen,
  onClose,
  activeExamCode,
  activeSubject,
  onSuccess,
}: UploadAnswerKeyModalProps) {
  const [approvedBy, setApprovedBy] = useState("Head Evaluator");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setErrorMsg("Please select an Answer Key / Solution file (PDF, DOCX, or Image).");
      return;
    }

    setIsUploading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      if (activeExamCode) {
        formData.append("exam_code", activeExamCode);
      }
      formData.append("approved_by", approvedBy);

      const res = await ParikshakAPI.uploadAnswerKeyFile(formData);
      setResult(res);
      if (onSuccess) onSuccess(res);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to upload answer key.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Upload Answer Key &amp; Solution Scheme</h2>
              <p className="text-xs text-slate-500">
                Extracts model solutions, domain keywords, and builds directed Concept Graphs
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {result ? (
          /* Success Screen with Concept Graph Summary */
          <div className="p-6 space-y-5">
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-emerald-900">Answer Key Processed &amp; Concept Graph Constructed</h4>
                <p className="text-xs text-emerald-700 mt-0.5">{result.message}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-200">
                <span className="text-amber-700 font-bold block flex items-center gap-1.5">
                  <Network className="w-3.5 h-3.5" />
                  Concept Graph Nodes:
                </span>
                <strong className="text-slate-900 text-sm mt-0.5 block">
                  {result.total_concept_nodes || 6} Total Concept Nodes Mapped
                </strong>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-500 block">Questions Mapped:</span>
                <strong className="text-slate-900 text-sm mt-0.5 block">
                  {result.questions_mapped} Question Sections
                </strong>
              </div>
            </div>

            {/* Keywords Sample */}
            {result.extracted_keywords_sample && result.extracted_keywords_sample.length > 0 && (
              <div className="space-y-1.5 p-3.5 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-purple-600" />
                  Extracted Checking Keywords ({result.extracted_keywords_sample.length}):
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {result.extracted_keywords_sample.map((kw: string, i: number) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-white border border-purple-200 rounded-lg text-[11px] font-bold text-purple-800 shadow-2xs"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Parsed Sections Details */}
            {result.parsed_sections && result.parsed_sections.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 block">
                  Question-wise Concept Profile &amp; Nodes:
                </span>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {result.parsed_sections.map((sec: any, idx: number) => (
                    <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <strong className="text-amber-800 font-bold">{sec.question_id || `Question ${idx + 1}`}</strong>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          {sec.concept_graph?.nodes?.length || 3} Nodes Linked
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 line-clamp-2 italic">
                        &ldquo;{sec.model_solution_text}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 transition cursor-pointer flex items-center gap-1.5"
              >
                <span>Proceed to Step 3 (Upload Answer Sheets)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Form Screen */
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {errorMsg && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                {errorMsg}
              </div>
            )}

            {/* Subject Notice */}
            <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-2xl flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-amber-900 block">Target Examination:</span>
                <span className="text-amber-800">
                  {activeExamCode || "Active Exam"} {activeSubject ? `• ${activeSubject}` : ""}
                </span>
              </div>
              <div className="px-2.5 py-1 bg-white border border-amber-200 rounded-lg text-[10px] font-bold text-amber-800">
                Step 2 of 4
              </div>
            </div>

            {/* Evaluator / Approver */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Scheme Approved By (Faculty / Head Examiner)</label>
              <input
                type="text"
                required
                value={approvedBy}
                onChange={(e) => setApprovedBy(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
            </div>

            {/* File Upload Dropzone */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                Official Answer Key File (PDF, DOCX, TXT, or Scan)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.doc,.png,.jpg,.jpeg,.txt"
                onChange={handleFileChange}
                className="hidden"
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "p-6 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all",
                  selectedFile
                    ? "border-emerald-300 bg-emerald-50/50"
                    : "border-slate-200 hover:border-amber-300 hover:bg-amber-50/20 bg-slate-50/50"
                )}
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-2xl flex items-center justify-center",
                    selectedFile ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                  )}
                >
                  <Upload className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-800">
                    {selectedFile ? selectedFile.name : "Click to select or drop Answer Key PDF"}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {selectedFile
                      ? `${(selectedFile.size / 1024).toFixed(1)} KB • Ready to extract concept graph`
                      : "Supports Multi-Page PDF, Word (.docx), Scanned Keys"}
                  </p>
                </div>
              </div>
            </div>

            {/* Info note */}
            <div className="p-3 bg-purple-50/50 border border-purple-100 rounded-xl text-[11px] text-purple-900 space-y-1">
              <strong className="font-bold flex items-center gap-1 text-purple-800">
                <Sparkles className="w-3.5 h-3.5" />
                Automated NLP Processing:
              </strong>
              <p className="text-slate-600">
                PARIKSHAK will extract question-wise step solutions, identify domain keywords, and construct a directed Concept Graph to evaluate student proofs and calculate exact &ldquo;Marks Kahan Kate&rdquo; deductions.
              </p>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                disabled={isUploading}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 rounded-xl transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isUploading}
                className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className={cn("w-3.5 h-3.5", isUploading && "animate-spin")} />
                {isUploading ? "Extracting Concept Graph..." : "Upload & Build Concept Graph"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
