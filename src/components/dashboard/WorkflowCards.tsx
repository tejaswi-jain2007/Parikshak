"use client";

import React, { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import AIStatusBadge from "@/components/ui/AIStatusBadge";
import {
  Upload,
  Camera,
  FileImage,
  FileText,
  File,
  CheckCircle2,
  ChevronRight,
  Brain,
  ArrowDown,
  Sparkles,
  Play,
  X,
  Image as ImageIcon,
  Loader2,
  Eye,
  BookOpen,
  ClipboardCheck,
  Settings2,
  Shield,
  Target,
  Zap,
} from "lucide-react";
import Link from "next/link";

// ── Upload Card ──
export function UploadCard() {
  const [isDragOver, setIsDragOver] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; type: string; size: string }[]>([
    { name: "answer_sheet_01.jpg", type: "jpg", size: "2.4 MB" },
    { name: "answer_sheet_02.png", type: "png", size: "3.1 MB" },
    { name: "answer_sheet_03.pdf", type: "pdf", size: "1.8 MB" },
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processed, setProcessed] = useState(true);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    // Simulate file upload
    const newFile = { name: `answer_sheet_${uploadedFiles.length + 1}.jpg`, type: "jpg", size: "2.7 MB" };
    setUploadedFiles(prev => [...prev, newFile]);
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 2000);
  }, [uploadedFiles.length]);

  const handleFileSelect = () => {
    const newFile = { name: `answer_sheet_${uploadedFiles.length + 1}.png`, type: "png", size: "3.2 MB" };
    setUploadedFiles(prev => [...prev, newFile]);
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 1500);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const fileIcon = (type: string) => {
    switch (type) {
      case "jpg":
      case "png": return <ImageIcon className="w-4 h-4 text-blue-500" />;
      case "pdf": return <FileText className="w-4 h-4 text-red-500" />;
      default: return <File className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[var(--shadow-card)] card-hover overflow-hidden">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
              <Upload className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full">
              {uploadedFiles.length > 0 ? `${uploadedFiles.length} Sheets Ready` : "Upload"}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-1.5">Upload Answer Sheets</h3>
          <p className="text-sm text-slate-500 leading-relaxed mb-4">
            Upload handwritten answer-sheet photos or PDF files. Parikshak automatically detects pages, questions and answer regions.
          </p>

          {/* File type badges */}
          <div className="flex gap-2 mb-4">
            {["JPG", "PNG", "PDF"].map((type) => (
              <span key={type} className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md tracking-wide">
                {type}
              </span>
            ))}
          </div>

          {/* Drop Zone */}
          <div
            className={cn(
              "drop-zone p-6 text-center cursor-pointer mb-4 transition-all",
              isDragOver && "active"
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleFileSelect}
          >
            <Upload className={cn(
              "w-8 h-8 mx-auto mb-2 transition-colors",
              isDragOver ? "text-indigo-500" : "text-slate-300"
            )} />
            <p className="text-sm text-slate-500">
              <span className="text-indigo-600 font-medium">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-slate-400 mt-1">JPG, PNG, or PDF up to 50MB</p>
          </div>

          {/* Uploaded Files */}
          {uploadedFiles.length > 0 && (
            <div className="space-y-2 mb-4 max-h-[140px] overflow-y-auto">
              {uploadedFiles.map((file, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-lg group">
                  {fileIcon(file.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-700 truncate">{file.name}</p>
                    <p className="text-[10px] text-slate-400">{file.size}</p>
                  </div>
                  <button onClick={() => removeFile(i)} className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-200 rounded transition-all">
                    <X className="w-3 h-3 text-slate-400" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Post-upload stats */}
          {processed && uploadedFiles.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mb-4 p-3 bg-emerald-50 rounded-xl border border-emerald-200">
              <div className="text-center">
                <p className="text-lg font-bold text-emerald-700">24</p>
                <p className="text-[10px] text-emerald-600">Pages Detected</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-emerald-700">96%</p>
                <p className="text-[10px] text-emerald-600">Image Quality</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-emerald-700">30</p>
                <p className="text-[10px] text-emerald-600">Questions Found</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-emerald-700">92%</p>
                <p className="text-[10px] text-emerald-600">OCR Confidence</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleFileSelect}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              Upload Sheets
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-700 text-sm font-medium rounded-xl hover:bg-slate-200 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>

          {processed && uploadedFiles.length > 0 && (
            <div className="mt-3">
              <AIStatusBadge status="ready" label="AI Ready" size="sm" />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ── Setup Card ──
export function SetupCard() {
  const [step, setStep] = useState(3); // 1 = Q paper, 2 = Answer Key, 3 = Rubric generated
  const [rubricApproved, setRubricApproved] = useState(false);
  const [generating, setGenerating] = useState(false);

  const handleGenerateRubric = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setStep(3);
    }, 2500);
  };

  const rubricChecks = [
    "Expected Concepts",
    "Required Steps",
    "Partial Marks",
    "Accepted Alternatives",
    "Critical Errors",
    "Units / Formats",
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[var(--shadow-card)] card-hover overflow-hidden">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center">
            <Settings2 className="w-5 h-5 text-purple-600" />
          </div>
          <span className={cn(
            "text-xs font-semibold px-2.5 py-1 rounded-full border",
            rubricApproved
              ? "text-emerald-700 bg-emerald-50 border-emerald-200"
              : step >= 3
              ? "text-purple-700 bg-purple-50 border-purple-200"
              : "text-slate-600 bg-slate-50 border-slate-200"
          )}>
            {rubricApproved ? "Approved" : step >= 3 ? "Rubric Ready" : `Step ${step} of 3`}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-1.5">Set Up Evaluation</h3>
        <p className="text-sm text-slate-500 leading-relaxed mb-5">
          Upload the question paper and answer key. Parikshak generates a question-specific evaluation rubric for AI checking.
        </p>

        {/* Steps */}
        <div className="space-y-3 mb-5">
          {[
            { num: 1, label: "Upload Question Paper", icon: FileText },
            { num: 2, label: "Upload Answer Key", icon: ClipboardCheck },
            { num: 3, label: "AI Generates Rubric", icon: Brain },
          ].map(({ num, label, icon: Icon }) => (
            <div key={num} className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all",
              step >= num
                ? "bg-emerald-50 border-emerald-200"
                : step === num - 1
                ? "bg-indigo-50 border-indigo-200 cursor-pointer hover:bg-indigo-100"
                : "bg-slate-50 border-slate-200"
            )}
            onClick={() => {
              if (step === num - 1 && num <= 2) {
                setTimeout(() => setStep(num), 800);
              }
              if (num === 3 && step === 2) handleGenerateRubric();
            }}
            >
              <div className={cn(
                "w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold",
                step >= num ? "bg-emerald-500 text-white" :
                step === num - 1 ? "bg-indigo-500 text-white" :
                "bg-slate-200 text-slate-500"
              )}>
                {step >= num ? <CheckCircle2 className="w-4 h-4" /> : num}
              </div>
              <span className={cn(
                "text-sm font-medium",
                step >= num ? "text-emerald-700" :
                step === num - 1 ? "text-indigo-700" : "text-slate-500"
              )}>{label}</span>
              {num === 3 && generating && <Loader2 className="w-4 h-4 text-indigo-500 animate-spin ml-auto" />}
            </div>
          ))}
        </div>

        {/* Rubric Preview */}
        {step >= 3 && !generating && (
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 mb-4">
            <p className="text-xs font-semibold text-slate-700 mb-2">AI-Generated Rubric</p>
            <div className="grid grid-cols-2 gap-1.5">
              {rubricChecks.map((check) => (
                <div key={check} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                  <span className="text-[11px] text-slate-600">{check}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action */}
        {step >= 3 && !generating && (
          <div className="space-y-2">
            <Link href="/evaluation">
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-purple-600 text-white text-sm font-semibold rounded-xl hover:bg-purple-700 transition-colors">
                <Eye className="w-4 h-4" />
                Review AI Rubric
              </button>
            </Link>
            {!rubricApproved && (
              <button
                onClick={() => setRubricApproved(true)}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-xl hover:bg-emerald-700 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                Approve Rubric
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Start AI Checking Card ──
export function StartAICheckingCard() {
  const [isStarted, setIsStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const pipelineSteps = [
    { label: "Handwriting (TrOCR)", icon: Sparkles },
    { label: "Question Mapping", icon: Target },
    { label: "Concept + Rubric", icon: ClipboardCheck },
    { label: "AI Subject Model", icon: Brain },
    { label: "Deterministic Verification", icon: Shield },
    { label: "Final Marks & Rationale", icon: Zap },
  ];

  const handleStart = () => {
    setIsStarted(true);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setCurrentStep(step);
      if (step >= pipelineSteps.length) {
        clearInterval(interval);
      }
    }, 600);
  };

  return (
    <div className="relative bg-white rounded-2xl border-2 border-indigo-200 shadow-[var(--shadow-md)] card-hover overflow-hidden">
      {/* Gradient accent border top */}
      <div className="h-1 ai-gradient" />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-11 h-11 rounded-xl ai-gradient flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <AIStatusBadge status="ready" size="sm" />
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-1.5">Start AI Checking</h3>
        <p className="text-sm text-slate-500 leading-relaxed mb-5">
          Parikshak automatically understands handwriting, maps answers to questions, evaluates concepts and reasoning, verifies calculations and generates explainable marks.
        </p>

        {/* Mini AI Pipeline */}
        <div className="p-4 bg-gradient-to-br from-slate-50 to-indigo-50/50 rounded-xl border border-slate-200 mb-5">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-3">AI Evaluation Pipeline</p>
          <div className="space-y-1">
            {pipelineSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.label}>
                  <div className={cn(
                    "flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-all duration-300",
                    isStarted && currentStep > i ? "bg-emerald-50" :
                    isStarted && currentStep === i ? "bg-indigo-50" :
                    "bg-transparent"
                  )}>
                    <Icon className={cn(
                      "w-4 h-4 shrink-0 transition-colors",
                      isStarted && currentStep > i ? "text-emerald-600" :
                      isStarted && currentStep === i ? "text-indigo-600" :
                      "text-slate-400"
                    )} />
                  <span className={cn(
                    "text-xs font-medium transition-colors",
                    isStarted && currentStep > i ? "text-emerald-700" :
                    isStarted && currentStep === i ? "text-indigo-700" :
                    "text-slate-500"
                  )}>
                    {step.label}
                  </span>
                  {isStarted && currentStep > i && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-auto" />
                  )}
                  {isStarted && currentStep === i && (
                    <Loader2 className="w-3.5 h-3.5 text-indigo-500 animate-spin ml-auto" />
                  )}
                </div>
                {i < pipelineSteps.length - 1 && (
                  <div className="flex justify-center">
                    <ArrowDown className={cn(
                      "w-3 h-3 transition-colors",
                      isStarted && currentStep > i ? "text-emerald-400" : "text-slate-300"
                    )} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-5 p-3 bg-indigo-50/50 rounded-xl border border-indigo-100">
          <div>
            <p className="text-sm font-bold text-slate-900">42 Answer Sheets</p>
            <p className="text-xs text-slate-500">Ready for AI Evaluation</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold ai-gradient-text">91%</p>
            <p className="text-xs text-slate-500">Avg AI Confidence</p>
          </div>
        </div>

        {/* CTA */}
        {!isStarted ? (
          <Link href="/evaluation/progress">
            <button
              onClick={handleStart}
              className="w-full flex items-center justify-center gap-2 py-3.5 ai-gradient text-white text-sm font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/20"
            >
              <Play className="w-4 h-4" />
              Start AI Checking
              <ChevronRight className="w-4 h-4" />
            </button>
          </Link>
        ) : (
          <Link href="/evaluation/progress">
            <button className="w-full flex items-center justify-center gap-2 py-3.5 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-colors">
              <Eye className="w-4 h-4" />
              View AI Evaluation Progress
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}
