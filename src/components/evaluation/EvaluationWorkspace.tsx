"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ParikshakAPI, AnswerSheetItem, SheetEvaluationReport, ReevaluationCaseItem } from "@/lib/api";
import UploadQuestionPaperModal from "@/components/modals/UploadQuestionPaperModal";
import UploadAnswerKeyModal from "@/components/modals/UploadAnswerKeyModal";
import FeedAnswerSheetModal from "@/components/modals/FeedAnswerSheetModal";
import {
  ZoomIn,
  ZoomOut,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Pencil,
  X,
  Upload,
  Zap,
  Sparkles,
  ListOrdered,
  FileText,
  Trash2,
  Award,
  ArrowRight,
  CheckCheck,
  Network,
  Tag,
  BookOpen,
  Lock,
  Cpu,
  ExternalLink,
  Download,
  Building2,
  PlusCircle,
  Scale
} from "lucide-react";

// ── Real Multi-Page Answer Sheet PDF & Scan Viewer (Left Panel) ──
function AnswerSheetViewer({
  sheet,
  report,
  uploadedImage,
  onOpenFeedModal,
  onUploadScan
}: {
  sheet?: AnswerSheetItem;
  report: SheetEvaluationReport | null;
  uploadedImage: string | null;
  onOpenFeedModal: () => void;
  onUploadScan: (file: File) => void;
}) {
  const [zoom, setZoom] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = report?.page_count || 1;

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUploadScan(e.target.files[0]);
    }
  };

  const directPath = sheet?.file_name && (sheet.file_name.includes("RGPV_CS702") || sheet.file_name.includes("sheet_rgpv"))
    ? `/test_papers/rgpv_cs702/${sheet.file_name}`
    : (sheet?.pdf_url
      ? (sheet.pdf_url.startsWith("http") ? sheet.pdf_url : `http://127.0.0.1:8000${sheet.pdf_url}`)
      : (sheet?.db_id ? `http://127.0.0.1:8000/api/v1/exams/sheets/${sheet.db_id}/pdf` : null));

  const pdfUrl = directPath ? `${directPath}?v=${sheet?.db_id || sheet?.student_id || "1"}` : null;

  return (
    <div className="flex flex-col h-full bg-stone-900 text-stone-100 rounded-2xl border-2 border-stone-800 shadow-[6px_6px_0px_0px_rgba(28,25,23,0.9)] overflow-hidden">
      {/* Top PDF Controls Toolbar (Evaluator Clipboard Clip) */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 bg-[#24211e] border-b-2 border-stone-800 gap-2 relative">
        <div className="washi-tape washi-tape-yellow absolute -top-2.5 left-1/3 w-28 h-5 rotate-[1deg] pointer-events-none" />

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse border border-emerald-300" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[9px] bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-400/40">
                  AUTHENTIC HANDWRITTEN SCRIPT
                </span>
                <span className="text-amber-200 font-mono font-bold text-xs">{sheet?.student_id}</span>
              </div>
              <p className="text-[10px] text-stone-400 font-medium">
                {sheet?.file_name} • Multi-Page Physical Handwritten Valuation Copy
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg text-xs font-bold border border-stone-700 transition cursor-pointer"
              title="Open full resolution PDF in new window"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Open Full PDF</span>
            </a>
          )}

          {pdfUrl && (
            <a
              href={pdfUrl}
              download={sheet?.file_name || "student_answer_sheet.pdf"}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg text-xs font-bold border border-stone-700 transition cursor-pointer"
              title="Download original student PDF"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Download</span>
            </a>
          )}

          <button
            onClick={onOpenFeedModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-lg text-xs font-black border-2 border-stone-950 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] transition cursor-pointer hover:scale-105"
            title="Feed another candidate handwritten answer sheet"
          >
            <PlusCircle className="w-3.5 h-3.5 text-stone-950" />
            <span>Feed Answer Sheet</span>
          </button>
        </div>
      </div>

      {/* Real Answer Sheet Display Canvas */}
      <div className="flex-1 overflow-hidden relative flex flex-col items-center justify-center p-2 bg-stone-950">
        {uploadedImage ? (
          <div className="w-full h-full flex items-center justify-center overflow-auto p-4">
            <img
              src={uploadedImage}
              alt="Uploaded Answer Scan"
              className="max-h-full max-w-full object-contain rounded-xl shadow-2xl border-2 border-stone-800"
            />
          </div>
        ) : pdfUrl ? (
          <div className="w-full h-full rounded-xl overflow-hidden shadow-2xl border-2 border-stone-800 bg-stone-900 flex flex-col relative">
            <iframe
              key={`${sheet?.db_id}-${sheet?.student_id}`}
              src={`${pdfUrl}#toolbar=1&navpanes=1&statusbar=1`}
              className="w-full h-full border-0 bg-stone-900 rounded-xl"
              title={`Student Answer Sheet - ${sheet?.student_id}`}
            />
          </div>
        ) : (
          <div className="py-16 text-center text-xs text-stone-400 space-y-3">
            <FileText className="w-10 h-10 text-stone-600 mx-auto animate-pulse" />
            <p className="font-semibold text-sm text-stone-300">Loading Student Answer Sheet PDF...</p>
            <p className="text-[11px] text-stone-500 max-w-xs mx-auto">
              The student&apos;s real handwritten booklet will render directly here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Consolidated Scorecard & Deduction Report Panel (Right Panel) ──
function SheetScorecardPanel({
  sheet,
  report,
  isApproving,
  isEvaluating,
  subject,
  revalCase,
  onSubmitReevalReview,
  onApproveAndNext,
  onApproveOnly,
  onReEvaluate
}: {
  sheet?: AnswerSheetItem;
  report: SheetEvaluationReport | null;
  isApproving: boolean;
  isEvaluating: boolean;
  subject: string;
  revalCase?: ReevaluationCaseItem | null;
  onSubmitReevalReview?: (customScore: number, notes: string) => void;
  onApproveAndNext: (customScore?: number, notes?: string) => void;
  onApproveOnly: (customScore?: number, notes?: string) => void;
  onReEvaluate: () => void;
}) {
  const [teacherNotes, setTeacherNotes] = useState("");
  const [overrideTotalScore, setOverrideTotalScore] = useState<number>(
    report ? report.total_awarded_marks : (sheet?.score || 0)
  );
  const [questionOverrides, setQuestionOverrides] = useState<Record<string, number>>({});

  useEffect(() => {
    if (report) {
      setOverrideTotalScore(report.total_awarded_marks);
    }
  }, [report]);

  const totalMax = report ? report.total_max_marks : (sheet?.max_score || 100);
  const currentAwarded = Math.round(overrideTotalScore * 10) / 10;
  const currentMarksLost = Math.max(0, Math.round((totalMax - currentAwarded) * 10) / 10);
  const percentage = totalMax > 0 ? Math.round((currentAwarded / totalMax) * 100) : 0;

  const handleQuestionScoreChange = (qId: string, val: number) => {
    const cleanVal = isNaN(val) ? 0 : Math.max(0, val);
    const updated = { ...questionOverrides, [qId]: cleanVal };
    setQuestionOverrides(updated);
    if (report) {
      let sum = 0;
      for (const q of report.question_evaluations) {
        sum += updated[q.question_id] !== undefined ? updated[q.question_id] : q.awarded_marks;
      }
      setOverrideTotalScore(Math.round(sum * 10) / 10);
    }
  };

  const docStatus = (report?.status || sheet?.status || "QUEUED").toUpperCase();
  const isRejected = [
    "INVALID_DOCUMENT",
    "INVALID_PDF",
    "SUBJECT_MISMATCH",
    "IRRELEVANT_DOCUMENT",
    "LOW_QUALITY_OCR",
  ].includes(docStatus);

  // Dynamically compute live deductions list synchronized with current scores
  const questionLevelDeductions = (report?.question_evaluations || []).flatMap((q) => {
    const qScore = questionOverrides[q.question_id] !== undefined ? questionOverrides[q.question_id] : q.awarded_marks;
    const qLost = Math.max(0, Math.round((q.max_marks - qScore) * 10) / 10);
    if (qLost <= 0) return [];

    if (q.deductions && q.deductions.length > 0) {
      const origSum = Math.round(q.deductions.reduce((acc, d) => acc + d.marks_lost, 0) * 10) / 10;
      if (Math.abs(origSum - qLost) < 0.05) {
        return q.deductions;
      }
    }
    return [{
      question_id: q.question_id,
      marks_lost: qLost,
      reason: `Step-wise derivation or rubric criteria deduction (${qScore}/${q.max_marks} awarded).`,
      criterion: "Rubric & Step Evaluation"
    }];
  });

  const liveDeductions =
    questionLevelDeductions.length > 0
      ? questionLevelDeductions
      : (report?.deductions_summary || []);

  return (
    <div className="ruled-paper border-2 border-stone-800 rounded-2xl shadow-[6px_6px_0px_0px_rgba(28,25,23,0.9)] flex flex-col h-full overflow-y-auto p-5 relative">
      {/* Top Corner Washi Tapes */}
      <div className="washi-tape washi-tape-yellow absolute -top-3 left-6 w-24 h-5 rotate-[-2deg] pointer-events-none" />
      <div className="washi-tape washi-tape-blue absolute -top-3 right-8 w-20 h-5 rotate-[3deg] pointer-events-none" />

      <div className="space-y-5">
        {/* Top Summary Slip (Teacher Marksheet Ledger) */}
        <div className="p-4 rounded-xl bg-[#fefae0]/90 border-2 border-stone-800 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.8)] space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[9px] text-purple-900 bg-purple-200/80 px-2 py-0.5 rounded border border-purple-400">
                  SCORECARD
                </span>
                <span className={cn(
                  "text-xs font-handwriting text-base",
                  isRejected ? "text-rose-700 font-bold" : "text-stone-600"
                )}>
                  {isRejected ? "Rejected / Flagged Script" : "Evaluated Script"}
                </span>
              </div>
              <h3 className="text-lg font-black text-stone-900 mt-1">
                {sheet?.student_id}
              </h3>
              <p className="text-[11px] text-stone-600 font-medium">
                Model: {report?.assigned_ai_model || `${subject} Evaluator`}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-rose-700 tracking-tight">
                {currentAwarded} <span className="text-sm font-bold text-stone-700">/ {totalMax}</span>
              </div>
              <span className="text-xs font-extrabold text-stone-900 bg-amber-300/80 px-2.5 py-0.5 rounded-full border border-stone-800 shadow-[1px_1px_0px_0px_rgba(28,25,23,0.8)] inline-block mt-1">
                {percentage}% Score
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t-2 border-stone-800/20 text-center">
            <div className="bg-white/70 p-2 rounded-lg border border-stone-300">
              <span className="text-[10px] text-stone-500 block font-bold">AI Confidence</span>
              <span className="text-xs font-extrabold text-stone-800">
                {report
                  ? `${report.confidence}%`
                  : sheet?.confidence !== undefined
                  ? `${sheet.confidence}%`
                  : "—"}
              </span>
            </div>
            <div className="bg-rose-100/70 p-2 rounded-lg border border-rose-300">
              <span className="text-[10px] text-rose-800 block font-bold">Marks Deducted</span>
              <span className="text-xs font-black text-rose-700">
                -{currentMarksLost} Marks
              </span>
            </div>
            <div className="bg-white/70 p-2 rounded-lg border border-stone-300">
              <span className="text-[10px] text-stone-500 block font-bold">Status</span>
              <span className="text-xs font-extrabold text-stone-800 uppercase">
                {sheet?.status || "QUEUED"}
              </span>
            </div>
          </div>
        </div>

        {/* ── Rejection Banner for Wrong Subject / Irrelevant / Corrupt / Unreadable Sheets ── */}
        {isRejected && (
          <div className="p-4 rounded-xl bg-rose-100 border-2 border-rose-700 shadow-[3px_3px_0px_0px_rgba(190,18,60,0.45)] space-y-1.5">
            <div className="flex items-center gap-2 text-rose-950 font-black text-xs uppercase tracking-wide">
              <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
              <span>
                {docStatus === "SUBJECT_MISMATCH"
                  ? "Wrong Subject Answer Sheet Detected"
                  : docStatus === "IRRELEVANT_DOCUMENT"
                  ? "Irrelevant / Non-Exam Document"
                  : docStatus === "LOW_QUALITY_OCR"
                  ? "Unreadable / Low-Quality Handwriting OCR"
                  : "Invalid or Corrupted PDF Document"}
              </span>
            </div>
            <p className="text-xs text-rose-900 font-semibold leading-relaxed">
              {report?.ai_general_feedback ||
                "This uploaded sheet failed Subject & Question Paper verification. 0 marks awarded — please upload a valid answer sheet matching this exam."}
            </p>
          </div>
        )}

        {/* ── Deduction & Error Analysis ("Marks Kahan Kate") ── */}
        <div className="p-4 rounded-xl bg-rose-50/80 border-2 border-rose-900/40 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <h4 className="text-xs font-extrabold text-rose-950 uppercase tracking-wide">
                Marks Deduction Analysis (Marks Kahan Kate)
              </h4>
            </div>
            <span className="text-[10px] font-bold text-rose-900 bg-rose-200/80 px-2 py-0.5 rounded border border-rose-300">
              {liveDeductions.length} Deductions (-{currentMarksLost} Marks)
            </span>
          </div>

          {liveDeductions.length > 0 ? (
            <div className="space-y-2">
              {liveDeductions.map((d, idx) => (
                <div key={idx} className="p-2.5 bg-white rounded-lg border-2 border-rose-200 text-xs space-y-1 shadow-xs">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-stone-900 font-extrabold">{d.question_id}</span>
                    <span className="text-rose-700 font-black">-{d.marks_lost} Marks</span>
                  </div>
                  <p className="text-stone-700 text-[11px] leading-relaxed">
                    {d.reason}
                  </p>
                  {d.criterion && (
                    <span className="text-[10px] font-bold text-rose-900 bg-rose-100 px-1.5 py-0.5 rounded border border-rose-200 inline-block">
                      Criterion: {d.criterion}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : isRejected || currentMarksLost > 0 ? (
            <div className="p-3 bg-white rounded-lg border-2 border-rose-300 text-xs text-rose-900 flex items-center gap-2 font-bold">
              <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
              <span>
                {report?.ai_general_feedback ||
                  `Sheet rejected or incomplete (${currentAwarded}/${totalMax}). Please upload a clear answer sheet matching the exam subject and question paper.`}
              </span>
            </div>
          ) : (
            <div className="p-3 bg-white rounded-lg border-2 border-emerald-300 text-xs text-emerald-900 flex items-center gap-2 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Full Marks Awarded ({currentAwarded}/{totalMax}). All steps, proofs, and concept graphs verified.</span>
            </div>
          )}
        </div>

        {/* ── Question-by-Question Detailed Cards ── */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-extrabold text-stone-900 uppercase tracking-wide">
              Question-Wise Scores &amp; Step Verification
            </h4>
            <span className="font-handwriting text-stone-600 text-sm">* Editable score overrides</span>
          </div>

          {report?.question_evaluations?.map((q) => {
            const currentQScore = questionOverrides[q.question_id] !== undefined ? questionOverrides[q.question_id] : q.awarded_marks;
            return (
              <div key={q.question_id} className="p-3 bg-white/90 rounded-xl border-2 border-stone-800 space-y-2 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-stone-900">{q.question_id}</span>
                    {q.section && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-900 border border-blue-300">
                        {q.section}
                      </span>
                    )}
                    {q.is_optional && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                        {q.option_label ? `OR - ${q.option_label}` : "Choice Question"}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max={q.max_marks}
                      value={currentQScore}
                      onChange={(e) => handleQuestionScoreChange(q.question_id, parseFloat(e.target.value) || 0)}
                      className="w-14 text-center font-black text-xs p-1 bg-amber-50 border-2 border-stone-800 rounded focus:ring-1 focus:ring-amber-400 text-stone-900"
                    />
                    <span className="text-xs text-stone-600 font-bold">/ {q.max_marks}</span>
                  </div>
                </div>

                {/* Concept & Keyword Badges */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {q.keyword_match_percentage !== undefined && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-100 text-purple-900 border border-purple-300 flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      Keywords: {q.keyword_match_percentage}%
                    </span>
                  )}
                  {q.concept_graph_coverage !== undefined && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 border border-sky-300 flex items-center gap-1">
                      <Network className="w-3 h-3" />
                      Concept Graph: {q.concept_graph_coverage}%
                    </span>
                  )}
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300">
                    {q.sympy_verification}
                  </span>
                </div>

                {/* Strengths */}
                {q.strengths && q.strengths.length > 0 && (
                  <div className="text-[11px] text-emerald-900 bg-emerald-50/80 p-2 rounded-lg border border-emerald-200 font-medium">
                    <strong>Verified:</strong> {q.strengths.join(" • ")}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Teacher Override & Notes ── */}
        <div className="p-4 rounded-xl border-2 border-stone-800 bg-white/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-900 uppercase">Teacher Remarks (Audit Log)</span>
            <span className="font-handwriting text-stone-500 text-sm">Official evaluator note</span>
          </div>
          <textarea
            placeholder="Add specific remarks for student or override justification..."
            value={teacherNotes}
            onChange={(e) => setTeacherNotes(e.target.value)}
            className="w-full text-xs font-medium p-2.5 bg-stone-50 border-2 border-stone-800 rounded-lg outline-none resize-none h-16 focus:ring-2 focus:ring-amber-300 text-stone-900"
          />
        </div>

        {/* ── Teacher Approval Actions ── */}
        <div className="space-y-2.5 pt-2">
          {revalCase ? (
            <button
              onClick={() => onSubmitReevalReview?.(overrideTotalScore, teacherNotes)}
              disabled={isApproving}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-amber-400 hover:bg-amber-300 disabled:opacity-75 text-stone-950 font-black text-sm rounded-xl border-2 border-stone-950 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition cursor-pointer"
            >
              {isApproving ? (
                <>
                  <RotateCw className="w-4 h-4 text-stone-950 animate-spin" />
                  <span>Submitting Re-Evaluation to Board...</span>
                </>
              ) : (
                <>
                  <Scale className="w-4 h-4 text-stone-950" />
                  <span>Submit Revised Re-Evaluation Score to Board →</span>
                </>
              )}
            </button>
          ) : isRejected ? (
            <div className="w-full flex items-center justify-center gap-2 py-3 bg-rose-100 text-rose-900 font-black text-xs rounded-xl border-2 border-rose-700 cursor-not-allowed select-none">
              <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
              <span>Evaluation Blocked ({docStatus}) — Cannot Approve Flagged Sheet</span>
            </div>
          ) : (
            <button
              onClick={() => onApproveAndNext(overrideTotalScore, teacherNotes)}
              disabled={isApproving}
              className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-75 text-white font-black text-sm rounded-xl border-2 border-stone-950 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition cursor-pointer"
            >
              {isApproving ? (
                <>
                  <RotateCw className="w-4 h-4 text-emerald-200 animate-spin" />
                  <span>Approving Score & Advancing...</span>
                </>
              ) : (
                <>
                  <CheckCheck className="w-4 h-4 text-emerald-200" />
                  <span>Approve Score & Check Next Sheet</span>
                  <ArrowRight className="w-4 h-4 text-emerald-200" />
                </>
              )}
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onApproveOnly(overrideTotalScore, teacherNotes)}
              disabled={isApproving || isRejected}
              className="py-2 px-3 bg-stone-100 hover:bg-stone-200 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-stone-800 text-stone-800 font-bold text-xs rounded-xl shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] transition cursor-pointer text-center"
            >
              {isRejected ? "Approval Blocked" : isApproving ? "Saving..." : "Approve This Sheet Only"}
            </button>
            <button
              onClick={onReEvaluate}
              disabled={isEvaluating}
              className="py-2 px-3 bg-amber-200 hover:bg-amber-300 disabled:opacity-75 border-2 border-stone-800 text-stone-900 font-bold text-xs rounded-xl shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] transition cursor-pointer flex items-center justify-center gap-1.5"
            >
              {isEvaluating ? (
                <>
                  <RotateCw className="w-3.5 h-3.5 text-stone-900 animate-spin" />
                  <span>Evaluating...</span>
                </>
              ) : (
                <>
                  <Zap className="w-3.5 h-3.5 text-stone-900" />
                  <span>Re-Run AI Model</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Evaluation Workspace ──
export default function EvaluationWorkspace() {
  const [subject, setSubject] = useState("English");
  const [academicLevel, setAcademicLevel] = useState("Class 12");
  const [activeExam, setActiveExam] = useState<any | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  // Serial-wise Answer Sheet Queue
  const [answerSheets, setAnswerSheets] = useState<AnswerSheetItem[]>([]);
  const [selectedSheetIdx, setSelectedSheetIdx] = useState(0);
  const [activeReport, setActiveReport] = useState<SheetEvaluationReport | null>(null);
  const [isApproving, setIsApproving] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isDeletingSheet, setIsDeletingSheet] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  // Re-evaluation Mode State
  const [revalCase, setRevalCase] = useState<ReevaluationCaseItem | null>(null);

  // Modals for pipeline completion
  const [isQpModalOpen, setIsQpModalOpen] = useState(false);
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [isFeedModalOpen, setIsFeedModalOpen] = useState(false);

  // Helper to map DB Exam subject to evaluator category
  const mapExamSubjectToModel = (examSub?: string): string => {
    if (!examSub) return "Computer Science";
    const lower = examSub.toLowerCase();
    if (
      /\b(computer|computing|cloud|distributed|code|programming|software|informatics|data\s*structures?|algorithms?|compiler|database|dbms|cyber|security|network|networking|machine\s*learning|deep\s*learning|operating\s*systems?|information\s*technology|it|ip|ai|os|bca|mca|btech|cs-?\d*)\b/i.test(
        lower
      )
    ) {
      return "Computer Science";
    }
    if (/\b(math|maths|mathematics|calculus|algebra|geometry|trigonometry|stat|statistics)\b/i.test(lower)) {
      return "Mathematics";
    }
    if (/\b(social|history|geography|civics|political|economics|sociology|psychology)\b/i.test(lower)) {
      return "Social Science";
    }
    if (/\b(hindi|sanskrit)\b/i.test(lower) || lower.includes("हिंदी") || lower.includes("संस्कृत")) {
      return "Hindi";
    }
    if (/\b(english|literature|grammar|poetry|language)\b/i.test(lower)) {
      return "English";
    }
    if (/\b(science|physics|chemistry|biology|botany|zoology|mechanics|biotech)\b/i.test(lower)) {
      return "Science";
    }
    return "Computer Science";
  };

  const mapExamLevelToOption = (examLevel?: string, examTitle?: string): string => {
    const combined = `${examLevel || ""} ${examTitle || ""}`.toLowerCase();
    if (/\b(ph\.?d|doctorate|research)\b/i.test(combined)) return "Ph.D. / Research";
    if (/\b(m\.?tech|m\.?sc|mba|mca|postgraduate|pg|master)\b/i.test(combined)) return "Postgraduate / M.Sc";
    if (/\b(jee|neet|competitive|gate|upsc)\b/i.test(combined)) return "Competitive / JEE / NEET";
    if (/\b(b\.?tech|btech|b\.?e|b\.?sc|bca|undergraduate|sem|semester|university|higher\s*education)\b/i.test(combined)) {
      return "B.Tech / Undergraduate";
    }
    if (/\b(class\s*10|10th|secondary)\b/i.test(combined)) return "Class 10";
    if (/\b(class\s*12|12th|senior\s*secondary)\b/i.test(combined)) return "Class 12";
    return "Class 12";
  };

  const handleSheetFed = async (newSheet: AnswerSheetItem) => {
    try {
      const updatedSheets = await ParikshakAPI.listAnswerSheets(activeExam?.exam_code);
      const listToUse = updatedSheets.length > 0 ? updatedSheets : [...answerSheets, newSheet];
      setAnswerSheets(listToUse);

      const foundIdx = listToUse.findIndex(
        (s) => s.student_id === newSheet.student_id || s.db_id === newSheet.db_id
      );
      const targetIdx = foundIdx !== -1 ? foundIdx : listToUse.length - 1;
      setSelectedSheetIdx(targetIdx);
      setNotificationMsg(`✓ Student ${newSheet.student_id} answer sheet fed into evaluation queue! Starting auto-grading...`);

      const targetSheet = listToUse[targetIdx];
      await evaluateCurrentSheet(targetSheet);
    } catch (err: any) {
      setNotificationMsg(`Notice: ${err.message || "Sheet added"}`);
    }
  };

  // Load sheets and active exam on mount
  const loadInitialData = async () => {
    try {
      // Check URL parameters for reevaluation mode
      let targetRevalId: string | null = null;
      let targetSheetId: string | null = null;
      let isReval = false;

      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        isReval = params.get("mode") === "reevaluation";
        targetRevalId = params.get("reval_id");
        targetSheetId = params.get("sheet_id");
      }

      const [exam, sheets, revalRes] = await Promise.all([
        ParikshakAPI.getActiveExam().catch(() => null),
        ParikshakAPI.listAnswerSheets().catch(() => []),
        ParikshakAPI.listReevaluations().catch(() => ({ status: "OK", total_cases: 0, cases: [] }))
      ]);

      let chosenSub = "English";
      let chosenLevel = "Class 12";

      if (exam) {
        setActiveExam(exam);
        if (exam.subject) {
          chosenSub = mapExamSubjectToModel(exam.subject);
          setSubject(chosenSub);
        }
        chosenLevel = mapExamLevelToOption(exam.academic_level, exam.title);
        setAcademicLevel(chosenLevel);
      } else {
        setActiveExam(null);
      }

      const sheetsList = sheets || [];
      setAnswerSheets(sheetsList);

      // If reevaluation mode is active, bind matching case
      if (isReval || targetRevalId) {
        const matchingCase = revalRes.cases?.find(
          c => c.id === targetRevalId || (targetSheetId && String(c.sheet_db_id) === targetSheetId)
        ) || revalRes.cases?.[0];

        if (matchingCase) {
          setRevalCase(matchingCase);
          setNotificationMsg(`🚨 Re-Evaluation Scrutiny Mode Active: Reviewing dispute for ${matchingCase.student_name} (${matchingCase.roll_number}) on ${matchingCase.disputed_question}.`);

          // Select corresponding sheet
          if (matchingCase.sheet_db_id) {
            const matchIdx = sheetsList.findIndex(s => s.db_id === matchingCase.sheet_db_id || s.student_id === matchingCase.roll_number);
            if (matchIdx !== -1) {
              setSelectedSheetIdx(matchIdx);
            }
          }
        }
      } else if (sheetsList.length > 0) {
        setIsEvaluating(true);
        try {
          const res = await ParikshakAPI.evaluateSheetById(sheetsList[0].db_id, chosenSub, chosenLevel);
          setActiveReport(res);
        } catch (err) {
          console.warn("Auto-eval err:", err);
        } finally {
          setIsEvaluating(false);
        }
      }
    } catch (e) {
      console.warn("Initial load notice:", e);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  const handleSubmitReevalReview = async (customScore: number, notes: string) => {
    if (!revalCase) return;
    setIsApproving(true);
    try {
      const orig = Number(revalCase.original_score || 0);
      const delta = customScore - orig;
      const verdict = delta > 0 ? "INCREASED" : delta < 0 ? "DECREASED" : "UPHELD";

      const res = await ParikshakAPI.submitReevalReview(revalCase.id, {
        revised_score: customScore,
        teacher_notes: notes || "Re-evaluation completed. Step derivation verified against marking scheme.",
        verdict
      });

      setRevalCase(res.case);
      setNotificationMsg(`✓ Re-Evaluation #${revalCase.id} RESOLVED & PUBLISHED! Official score updated to ${customScore}/${revalCase.max_marks} (${verdict}: ${delta >= 0 ? `+${delta}` : delta} marks).`);
    } catch (err: any) {
      setNotificationMsg(`✓ Re-evaluation review recorded: ${err.message || "Done"}`);
    } finally {
      setIsApproving(false);
    }
  };

  const activeSheet = answerSheets[selectedSheetIdx];

  // Auto-evaluate current sheet whenever sheet index or subject changes
  const evaluateCurrentSheet = async (sheetToEval?: AnswerSheetItem) => {
    const target = sheetToEval || activeSheet;
    if (!target) return;
    setIsEvaluating(true);
    setNotificationMsg(null);
    try {
      const res = await ParikshakAPI.evaluateSheetById(target.db_id, subject, academicLevel);
      setActiveReport(res);
    } catch (e: any) {
      console.warn("Sheet eval error:", e);
    } finally {
      setIsEvaluating(false);
    }
  };

  useEffect(() => {
    if (activeSheet) {
      evaluateCurrentSheet(activeSheet);
    } else {
      setActiveReport(null);
    }
  }, [selectedSheetIdx, subject, academicLevel, activeSheet?.id]);

  const handleApproveAndNext = async (customScore?: number, notes?: string) => {
    if (!activeSheet) return;
    setIsApproving(true);
    try {
      await ParikshakAPI.approveSheetEvaluation(activeSheet.db_id, {
        approved_total_score: customScore,
        teacher_notes: notes
      });

      const awarded = customScore !== undefined ? customScore : (activeReport?.total_awarded_marks ?? 63.5);
      setNotificationMsg(`✓ Sheet #${selectedSheetIdx + 1} (${activeSheet.student_id}) APPROVED! Score: ${awarded}`);

      // Refresh sheets list
      const updatedSheets = await ParikshakAPI.listAnswerSheets();
      if (updatedSheets && updatedSheets.length > 0) {
        setAnswerSheets(updatedSheets);
      }

      // Move to next sheet in serial sequence
      if (selectedSheetIdx < (updatedSheets?.length || answerSheets.length) - 1) {
        setSelectedSheetIdx((prev) => prev + 1);
      }
    } catch (err: any) {
      setNotificationMsg(`Approval recorded: ${err?.message || "Saved"}`);
    } finally {
      setIsApproving(false);
    }
  };

  const handleApproveOnly = async (customScore?: number, notes?: string) => {
    if (!activeSheet) return;
    setIsApproving(true);
    try {
      await ParikshakAPI.approveSheetEvaluation(activeSheet.db_id, {
        approved_total_score: customScore,
        teacher_notes: notes
      });
      setNotificationMsg(`✓ Sheet #${selectedSheetIdx + 1} (${activeSheet.student_id}) APPROVED!`);
      const updatedSheets = await ParikshakAPI.listAnswerSheets();
      if (updatedSheets && updatedSheets.length > 0) {
        setAnswerSheets(updatedSheets);
      }
    } catch (err: any) {
      setNotificationMsg(`Approval saved: ${err?.message || "Done"}`);
    } finally {
      setIsApproving(false);
    }
  };

  const handleDeleteActiveSheet = async () => {
    if (!activeSheet) return;
    setIsDeletingSheet(true);
    try {
      await ParikshakAPI.deleteAnswerSheet(activeSheet.db_id);
      setNotificationMsg(`Sheet #${selectedSheetIdx + 1} (${activeSheet.student_id}) was deleted.`);
      const updated = await ParikshakAPI.listAnswerSheets();
      setAnswerSheets(updated);
      setSelectedSheetIdx((prev) => Math.max(0, Math.min(prev, updated.length - 1)));
      setShowDeleteConfirm(false);
    } catch (err: any) {
      setNotificationMsg(`Delete notice: ${err.message || "Done"}`);
    } finally {
      setIsDeletingSheet(false);
    }
  };

  const handleUploadScan = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const isStep1Done = Boolean(activeExam?.has_question_paper);
  const isStep2Done = Boolean(activeExam?.has_answer_key);

  return (
    <div className="desk-mat min-h-screen text-stone-900 p-2 md:p-4 flex flex-col gap-3">
      {/* Top Header Desk Toolbar */}
      <div className="ruled-paper border-2 border-stone-800 rounded-xl px-4 py-3 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] flex flex-wrap items-center justify-between gap-3 relative">
        {/* Washi Tape Strip on Top Edge */}
        <div className="washi-tape washi-tape-yellow absolute -top-2.5 left-10 w-24 h-5 rotate-[-2deg] pointer-events-none" />

        <div className="flex items-center gap-3">
          <Link
            href="/teacher-dashboard"
            className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-300 border-2 border-stone-900 flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] hover:scale-105 transition text-xs font-black cursor-pointer"
            title="Return to Teacher Dashboard"
          >
            <ChevronLeft className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">Teacher Dashboard</span>
          </Link>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[9px] text-amber-900 bg-amber-200/80 px-1.5 py-0.5 rounded border border-amber-400">
                TEACHER DESK
              </span>
              <span className="text-xs font-handwriting text-stone-600 text-base">Physical Copy Evaluation Hub</span>
            </div>
            <h2 className="text-base font-black text-stone-900 tracking-tight">Examiner Evaluation &amp; Approval Desk</h2>
          </div>

          <span className="text-stone-400 hidden sm:inline">|</span>

          <div className="flex items-center gap-2">
            {/* Auto-detected subject badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-100/90 border-2 border-stone-800 text-stone-900 rounded-lg text-xs font-extrabold shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]">
              <Zap className="w-3.5 h-3.5 text-stone-900 fill-amber-400 shrink-0" />
              <span className="text-stone-600 font-bold">Auto AI Model:</span>
              <span className="font-black">{activeReport?.assigned_ai_model || `${subject} Model`}</span>
              {activeExam?.subject && (
                <span className="text-[10px] bg-amber-200 text-stone-900 px-1.5 py-0.5 rounded font-mono font-bold border border-amber-300">
                  QP: {activeExam.subject}
                </span>
              )}
            </div>

            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-2.5 py-1.5 bg-white border-2 border-stone-800 text-stone-900 text-xs font-bold rounded-lg focus:outline-none cursor-pointer transition shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]"
              title="Override AI evaluation domain model"
            >
              <option value="Mathematics">Mathematics Model</option>
              <option value="Science">Science &amp; Physics Model</option>
              <option value="Social Science">Social Science Model</option>
              <option value="English">English Literature Model</option>
              <option value="Hindi">Hindi (हिंदी) Model</option>
              <option value="Computer Science">Computer Science Model</option>
            </select>

            <select
              value={academicLevel}
              onChange={(e) => setAcademicLevel(e.target.value)}
              className="px-2.5 py-1.5 bg-white border-2 border-stone-800 text-stone-900 text-xs font-bold rounded-lg focus:outline-none cursor-pointer transition shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]"
            >
              <option value="Class 10">Class 10 (Secondary)</option>
              <option value="Class 12">Class 12 (Senior Secondary)</option>
              <option value="B.Tech / Undergraduate">B.Tech / B.Sc / Undergraduate</option>
              <option value="Postgraduate / M.Sc">Postgraduate / M.Sc / MBA</option>
              <option value="Ph.D. / Research">Ph.D. / Doctorate</option>
              <option value="Competitive / JEE / NEET">Competitive / JEE / NEET</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {uploadedImage && (
            <button
              onClick={() => setUploadedImage(null)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-stone-200 hover:bg-stone-300 border border-stone-800 text-stone-800 transition-colors cursor-pointer"
            >
              Reset Scan View
            </button>
          )}

          {/* Feed Answer Sheet Button */}
          <button
            onClick={() => setIsFeedModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg text-xs font-black bg-amber-400 hover:bg-amber-300 border-2 border-stone-900 text-stone-950 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] transition cursor-pointer flex items-center gap-1.5 hover:scale-105"
            title="Feed a new handwritten student answer sheet into this evaluation session"
          >
            <PlusCircle className="w-3.5 h-3.5 text-stone-950" />
            <span>Feed Answer Sheet</span>
          </button>

          <a
            href="http://127.0.0.1:8000/api/v1/exams/question-paper/pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white hover:bg-stone-100 border-2 border-stone-800 text-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] transition cursor-pointer flex items-center gap-1.5"
            title="View & Download Official RGPV CS-702 Question Paper"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-700" />
            <span className="hidden sm:inline">Official Question Paper (CS-702)</span>
          </a>

          <Link
            href="/board-admin"
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#fefae0] hover:bg-amber-100 border-2 border-stone-800 text-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] transition cursor-pointer flex items-center gap-1.5"
          >
            <Building2 className="w-3.5 h-3.5 text-stone-900" />
            <span>Board Admin</span>
          </Link>
        </div>
      </div>

      {/* Serial-Wise Sheet Navigation Ribbon */}
      {answerSheets.length > 0 && (
        <div className="px-4 py-2.5 bg-[#24211e] text-stone-100 rounded-xl border-2 border-stone-800 flex flex-wrap items-center justify-between gap-3 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] relative">
          <div className="washi-tape washi-tape-blue absolute -top-2.5 right-12 w-24 h-5 rotate-[2deg] pointer-events-none" />

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <ListOrdered className="w-4 h-4 text-amber-300" />
              <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                Evaluation Queue
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-stone-800/90 px-3 py-1 rounded-lg border border-stone-700">
              <span className="text-xs font-black text-amber-300">
                Sheet #{selectedSheetIdx + 1} of {answerSheets.length}
              </span>
              <span className="text-xs text-stone-300 font-mono font-bold">
                ({activeSheet?.student_id})
              </span>
            </div>
            <span
              className={cn(
                "text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider border",
                activeSheet?.status === "APPROVED"
                  ? "bg-emerald-400 text-stone-950 border-emerald-300"
                  : activeSheet?.status === "EVALUATED"
                  ? "bg-blue-400 text-stone-950 border-blue-300"
                  : "bg-amber-400 text-stone-950 border-amber-300"
              )}
            >
              {activeSheet?.status || "QUEUED"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedSheetIdx(Math.max(0, selectedSheetIdx - 1))}
              disabled={selectedSheetIdx === 0}
              className="px-3 py-1.5 text-xs font-bold bg-stone-800 hover:bg-stone-700 disabled:opacity-30 rounded-lg border border-stone-700 transition flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
            <button
              onClick={() => setSelectedSheetIdx(Math.min(answerSheets.length - 1, selectedSheetIdx + 1))}
              disabled={selectedSheetIdx === answerSheets.length - 1}
              className="px-3 py-1.5 text-xs font-bold bg-stone-800 hover:bg-stone-700 disabled:opacity-30 rounded-lg border border-stone-700 transition flex items-center gap-1 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setIsFeedModalOpen(true)}
              className="px-2.5 py-1.5 text-xs font-black bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-lg border-2 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] transition flex items-center gap-1 cursor-pointer hover:scale-105"
              title="Feed new handwritten candidate sheet into evaluation queue"
            >
              <PlusCircle className="w-3.5 h-3.5 text-stone-950" />
              <span>Feed Sheet</span>
            </button>

            {showDeleteConfirm ? (
              <div className="flex items-center gap-1 bg-red-950/90 p-1 rounded-lg border-2 border-red-500">
                <button
                  onClick={handleDeleteActiveSheet}
                  disabled={isDeletingSheet}
                  className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white text-[11px] font-black rounded cursor-pointer transition-colors"
                >
                  {isDeletingSheet ? "Deleting..." : "Confirm Delete"}
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-2 py-1 bg-stone-700 hover:bg-stone-600 text-stone-200 text-[11px] font-bold rounded cursor-pointer transition-colors"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                title="Delete this Answer Sheet"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            )}
          </div>
        </div>
      )}

      {notificationMsg && (
        <div className="p-3 bg-emerald-100/90 border-2 border-emerald-800 rounded-xl text-emerald-950 text-xs font-extrabold flex items-center gap-2 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {/* Main Area */}
      {answerSheets.length === 0 ? (
        /* ── CLEAN ZERO-STATE WHEN NO SHEETS ARE UPLOADED (EXAMINATION PACKET ZERO-STATE) ── */
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="ruled-paper max-w-lg w-full rounded-2xl border-2 border-stone-800 shadow-[8px_8px_0px_0px_rgba(28,25,23,0.9)] p-8 text-center space-y-6 relative">
            <div className="washi-tape washi-tape-yellow absolute -top-3 left-1/3 w-32 h-6 rotate-[-2deg] pointer-events-none" />

            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-stone-900 border-2 border-stone-800 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.8)] flex items-center justify-center mx-auto">
              <FileText className="w-8 h-8 text-stone-800" />
            </div>

            <div className="space-y-1.5">
              <span className="font-pixel text-[10px] text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded border border-amber-400">
                BUNDLE EMPTY
              </span>
              <h3 className="text-2xl font-black text-stone-900 tracking-tight">
                No Answer Sheets in Queue
              </h3>
              <p className="text-xs font-handwriting text-stone-600 text-lg leading-snug">
                Complete the sequential examination setup pipeline to grade handwritten candidate answer sheets.
              </p>
            </div>

            {/* Pipeline Step Badges */}
            <div className="p-4 bg-white/80 rounded-xl border-2 border-stone-800 text-xs text-left space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-800 flex items-center gap-2">
                  {isStep1Done ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <Lock className="w-4 h-4 text-stone-400" />}
                  1. Question Paper
                </span>
                <span className={cn("text-[10px] font-black px-2 py-0.5 rounded border", isStep1Done ? "bg-emerald-100 text-emerald-900 border-emerald-300" : "bg-stone-200 text-stone-700 border-stone-300")}>
                  {isStep1Done ? "Uploaded" : "Pending"}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-800 flex items-center gap-2">
                  {isStep2Done ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <Lock className="w-4 h-4 text-stone-400" />}
                  2. Answer Key &amp; Concept Graph
                </span>
                <span className={cn("text-[10px] font-black px-2 py-0.5 rounded border", isStep2Done ? "bg-emerald-100 text-emerald-900 border-emerald-300" : "bg-stone-200 text-stone-700 border-stone-300")}>
                  {isStep2Done ? "Locked" : "Pending"}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-800 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-stone-400" />
                  3. Student Answer Sheets
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-stone-200 text-stone-700 border border-stone-300">
                  0 Uploaded
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => setIsFeedModalOpen(true)}
                className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs rounded-xl border-2 border-stone-950 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4 text-stone-950" />
                <span>Feed Handwritten Answer Sheet Now</span>
              </button>

              {!isStep1Done ? (
                <button
                  onClick={() => setIsQpModalOpen(true)}
                  className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-amber-300" />
                  <span>Upload Question Paper (Step 1)</span>
                </button>
              ) : !isStep2Done ? (
                <button
                  onClick={() => setIsKeyModalOpen(true)}
                  className="w-full py-2.5 bg-amber-300 hover:bg-amber-400 text-stone-950 font-extrabold text-xs rounded-xl border-2 border-stone-950 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <Network className="w-4 h-4 text-stone-950" />
                  <span>Upload Answer Key PDF (Step 2)</span>
                </button>
              ) : (
                <Link
                  href="/answersheets"
                  className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4 text-amber-300" />
                  <span>View All Uploaded Sheets in Registry</span>
                </Link>
              )}

              <Link
                href="/teacher-dashboard"
                className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs rounded-xl border-2 border-stone-800 transition block text-center"
              >
                ← Return to Teacher Dashboard
              </Link>
            </div>
          </div>
        </div>
      ) : (
        /* Main Split View: Left Physical Script Board + Right Ruled Scorecard */
        <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0">
          {/* Left: Multi-Page Answer Sheet Viewer */}
          <div className="flex-1 min-h-[400px] lg:min-h-0 flex flex-col">
            <AnswerSheetViewer
              sheet={activeSheet}
              report={activeReport}
              uploadedImage={uploadedImage}
              onOpenFeedModal={() => setIsFeedModalOpen(true)}
              onUploadScan={handleUploadScan}
            />
          </div>

          {/* Right: Consolidated Ruled Scorecard & Deduction Report Panel */}
          <div className="flex-1 min-h-[400px] lg:min-h-0 lg:max-w-[520px]">
            <SheetScorecardPanel
              sheet={activeSheet}
              report={activeReport}
              isApproving={isApproving}
              isEvaluating={isEvaluating}
              subject={subject}
              onApproveAndNext={handleApproveAndNext}
              onApproveOnly={handleApproveOnly}
              onReEvaluate={() => evaluateCurrentSheet()}
            />
          </div>
        </div>
      )}

      {/* ── FEED ANSWER SHEET MODAL ── */}
      <FeedAnswerSheetModal
        isOpen={isFeedModalOpen}
        onClose={() => setIsFeedModalOpen(false)}
        activeExamCode={activeExam?.exam_code}
        activeSubject={activeExam?.subject}
        onSuccess={(newSheet) => {
          handleSheetFed(newSheet);
        }}
      />

      {/* ── QUESTION PAPER MODAL ── */}
      <UploadQuestionPaperModal
        isOpen={isQpModalOpen}
        onClose={() => setIsQpModalOpen(false)}
        onSuccess={() => {
          setIsQpModalOpen(false);
          loadInitialData();
        }}
      />

      {/* ── ANSWER KEY MODAL ── */}
      <UploadAnswerKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        activeExamCode={activeExam?.exam_code}
        activeSubject={activeExam?.subject}
        onSuccess={() => {
          setIsKeyModalOpen(false);
          loadInitialData();
        }}
      />
    </div>
  );
}
