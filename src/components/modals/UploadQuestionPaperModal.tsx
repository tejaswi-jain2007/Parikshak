"use client";

import React, { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { ParikshakAPI } from "@/lib/api";
import {
  FileText,
  Upload,
  CheckCircle2,
  X,
  AlertCircle,
  Sparkles,
  BookOpen,
  GraduationCap,
  Clock,
  Award,
  Layers,
  Cpu,
} from "lucide-react";

interface UploadQuestionPaperModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (data: any) => void;
}

export const SUBJECT_OPTIONS = [
  { id: "Mathematics", label: "Mathematics (Calculus, Algebra, Geometry, Statistics)", model: "MathEvaluationModel" },
  { id: "Physics", label: "Physics (Mechanics, Wave Dynamics, Modern Physics)", model: "ScienceEvaluationModel" },
  { id: "Chemistry", label: "Chemistry (Organic, Inorganic, Physical)", model: "ScienceEvaluationModel" },
  { id: "Biology", label: "Biology (Botany, Zoology, Physiology, Genetics)", model: "ScienceEvaluationModel" },
  { id: "Social Science", label: "Social Science (History, Civics, Geography, Economics)", model: "SocialScienceEvaluationModel" },
  { id: "English", label: "English (Literature, Language & Grammar)", model: "EnglishEvaluationModel" },
  { id: "Hindi", label: "Hindi (हिंदी व्याकरण, साहित्य एवं निबंध)", model: "HindiEvaluationModel" },
  { id: "Computer Science", label: "Computer Science & IT (Algorithms, Python, C++, DBMS)", model: "ComputerScienceModel" },
  { id: "Commerce", label: "Commerce & Accountancy (Financial Accounting, Business)", model: "SocialScienceEvaluationModel" },
  { id: "Law", label: "Law & Jurisprudence (Constitutional, Criminal, Corporate)", model: "SocialScienceEvaluationModel" },
  { id: "Medicine", label: "Medical Sciences (Anatomy, Pathology, Pharmacology)", model: "ScienceEvaluationModel" },
];

export const ACADEMIC_LEVELS = [
  { group: "School Education", levels: ["Class 6 - 8", "Class 9 - 10 (Secondary)", "Class 11 - 12 (Senior Secondary)"] },
  {
    group: "Undergraduate Degrees (Higher Ed)",
    levels: [
      "B.Tech / B.E (Engineering & Tech)",
      "B.Sc / B.S (Pure & Applied Sciences)",
      "B.Com / BBA (Commerce & Management)",
      "B.A (Humanities & Social Sciences)",
      "BCA / B.Sc IT (Computer Applications)",
      "MBBS / BDS / B.Pharm (Medical Sciences)",
      "LLB (Law & Legal Studies)",
    ],
  },
  {
    group: "Postgraduate & Masters Degrees",
    levels: [
      "M.Tech / M.E / MS (Master of Engineering)",
      "M.Sc (Master of Science)",
      "MBA / PGDM (Business Administration)",
      "M.A (Master of Arts)",
      "MCA (Master of Computer Applications)",
      "MD / MS (Doctor of Medicine / Master of Surgery)",
      "LLM (Master of Laws)",
    ],
  },
  {
    group: "Doctoral & Competitive Exams",
    levels: [
      "Ph.D. / Research Doctorate",
      "JEE Main & Advanced / NEET UG",
      "UPSC Civil Services Examination",
      "GATE / CSIR-NET",
      "CA Foundation / Intermediate / Final",
    ],
  },
];

export default function UploadQuestionPaperModal({
  isOpen,
  onClose,
  onSuccess,
}: UploadQuestionPaperModalProps) {
  const [title, setTitle] = useState("");
  const [examCode, setExamCode] = useState("EXAM-2026");
  const [subject, setSubject] = useState("Mathematics");
  const [academicLevel, setAcademicLevel] = useState("Class 12 (Senior Secondary)");
  const [totalMarks, setTotalMarks] = useState("100");
  const [durationMins, setDurationMins] = useState("180");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const currentModel = SUBJECT_OPTIONS.find((s) => s.id === subject)?.model || "ScienceEvaluationModel";

  const autoDetectSubjectFromFileName = (fileName: string): string | null => {
    const lower = fileName.toLowerCase();
    if (lower.includes("eng") || lower.includes("lit") || lower.includes("grammar")) return "English";
    if (lower.includes("math") || lower.includes("calc") || lower.includes("alg") || lower.includes("stat")) return "Mathematics";
    if (lower.includes("hindi") || lower.includes("हिंदी") || lower.includes("sanskrit")) return "Hindi";
    if (lower.includes("phy") || lower.includes("mechanic")) return "Physics";
    if (lower.includes("chem") || lower.includes("organic")) return "Chemistry";
    if (lower.includes("bio") || lower.includes("botany") || lower.includes("zoology")) return "Biology";
    if (lower.includes("social") || lower.includes("hist") || lower.includes("geo") || lower.includes("civic") || lower.includes("pol") || lower.includes("eco")) return "Social Science";
    if (lower.includes("comp") || lower.includes("cs") || lower.includes("prog") || lower.includes("it") || lower.includes("ip") || lower.includes("python")) return "Computer Science";
    return null;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      if (!title) {
        const nameWithoutExt = file.name.replace(/\.[^/.]+$/, "");
        setTitle(nameWithoutExt);
      }
      const detected = autoDetectSubjectFromFileName(file.name);
      if (detected) {
        setSubject(detected);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setErrorMsg("Please select a Question Paper file (PDF, Word, or Image).");
      return;
    }

    setIsUploading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("title", title || `${subject} Examination`);
      formData.append("exam_code", examCode);
      formData.append("subject", subject);
      formData.append("academic_level", academicLevel);
      formData.append("total_marks", totalMarks);
      formData.append("time_duration_mins", durationMins);

      const res = await ParikshakAPI.uploadQuestionPaperFile(formData);
      setResult(res);
      if (onSuccess) onSuccess(res);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to upload question paper.");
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
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Upload Examination Question Paper</h2>
              <p className="text-xs text-slate-500">Configure subject, class / degree level, and assign specialized AI model</p>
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
          /* Success Screen */
          <div className="p-6 space-y-6">
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-emerald-900">Question Paper Uploaded &amp; Configured</h4>
                <p className="text-xs text-emerald-700 mt-0.5">{result.message}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-500 block">Assigned AI Model:</span>
                <strong className="text-indigo-700 flex items-center gap-1.5 mt-0.5 font-mono">
                  <Cpu className="w-3.5 h-3.5" />
                  {result.assigned_ai_model}
                </strong>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-500 block">Total Max Marks:</span>
                <strong className="text-emerald-700 mt-0.5 block font-bold text-sm">
                  {result.total_marks} Marks
                </strong>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-500 block">Subject &amp; Level:</span>
                <strong className="text-slate-900 mt-0.5 block">{result.subject} • {result.academic_level}</strong>
              </div>
            </div>

            {/* Sections Summary */}
            {result.sections_detected && result.sections_detected.length > 0 && (
              <div className="p-3 bg-purple-50/70 border border-purple-200 rounded-xl space-y-1.5">
                <span className="text-xs font-bold text-purple-900 block flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-purple-600" />
                  Detected Sections ({result.sections_detected.length}):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {result.sections_detected.map((sec: string, idx: number) => (
                    <span key={idx} className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white border border-purple-200 text-purple-800">
                      {sec}
                    </span>
                  ))}
                  {result.choice_questions_count > 0 && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-900">
                      ★ {result.choice_questions_count} Choice / &apos;OR&apos; Questions Detected
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Questions Breakdown List */}
            {result.questions_detected && result.questions_detected.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 block">
                  Question-Wise Marks &amp; Internal Choice Extraction ({result.questions_detected.length} Questions):
                </span>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {result.questions_detected.map((q: any, i: number) => (
                    <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
                      <div className="flex items-center justify-between font-bold">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-900 font-mono">{typeof q === "string" ? `Q${i + 1}` : q.number}</span>
                          {q.section && (
                            <span className="text-[10px] font-semibold text-slate-500 bg-slate-200/70 px-1.5 py-0.2 rounded">
                              {q.section}
                            </span>
                          )}
                          {q.is_optional && (
                            <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.2 rounded-full border border-amber-200">
                              {q.option_label || "OR Option"}
                            </span>
                          )}
                        </div>
                        <span className="text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                          {typeof q === "string" ? "—" : `${q.marks} Marks`}
                        </span>
                      </div>
                      <p className="text-slate-600 text-[11px] leading-relaxed">
                        {typeof q === "string" ? q : (q.clean_text || q.text)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl hover:bg-indigo-700 transition cursor-pointer"
              >
                Proceed to Evaluation Workspace →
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

            {/* Title & Exam Code */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-700">Exam Title / Paper Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Mathematics Term II / Thermodynamics Final"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Exam Code</label>
                <input
                  type="text"
                  required
                  value={examCode}
                  onChange={(e) => setExamCode(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Subject Selector */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span>Select Subject (Specialized AI Evaluator Assigned)</span>
                <span className="text-[10px] text-indigo-600 font-mono font-semibold">
                  Model: {currentModel}
                </span>
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
              >
                {SUBJECT_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Academic Level / Degrees Dropdown */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                Class / Academic Degree Level (Supports School to Postgrad/PhD)
              </label>
              <select
                value={academicLevel}
                onChange={(e) => setAcademicLevel(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
              >
                {ACADEMIC_LEVELS.map((grp) => (
                  <optgroup key={grp.group} label={grp.group}>
                    {grp.levels.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Total Marks & Time */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-slate-500" />
                  Total Maximum Marks
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  max="1000"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  Duration (Minutes)
                </label>
                <input
                  type="number"
                  required
                  min="15"
                  max="360"
                  value={durationMins}
                  onChange={(e) => setDurationMins(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* File Upload Dropzone */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Question Paper File (PDF, DOCX, Scan)</label>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.doc,.png,.jpg,.jpeg"
                onChange={handleFileChange}
                className="hidden"
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "p-6 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all",
                  selectedFile
                    ? "border-emerald-300 bg-emerald-50/50"
                    : "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/20 bg-slate-50/50"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-2xl flex items-center justify-center",
                  selectedFile ? "bg-emerald-100 text-emerald-700" : "bg-indigo-100 text-indigo-700"
                )}>
                  <Upload className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-800">
                    {selectedFile ? selectedFile.name : "Click to select or drop Question Paper"}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {selectedFile ? `${(selectedFile.size / 1024).toFixed(1)} KB • Ready to parse` : "Supports PDF, DOCX, PNG, JPG (up to 50MB)"}
                  </p>
                </div>
              </div>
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
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className={cn("w-3.5 h-3.5", isUploading && "animate-spin")} />
                {isUploading ? "Uploading & Initializing Model..." : "Upload & Parse Paper"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
