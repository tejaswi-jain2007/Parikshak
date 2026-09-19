"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldAlert,
  AlertTriangle,
  Activity,
  GitPullRequest,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  EyeOff,
  AlertOctagon,
  Scale,
  RotateCcw,
  UserCog,
  BarChart3,
  LineChart,
  Users,
  FileSpreadsheet,
  GraduationCap,
  FileText,
  FileCheck2,
  BookmarkCheck,
  ListChecks,
  Cpu,
  Settings2,
  Atom,
  FolderKanban,
  CheckCircle2,
  Award,
  DownloadCloud,
  History,
  Clock,
  Smartphone,
  LayoutDashboard,
  Sparkles,
  MessageSquareDiff,
  BellRing,
  ArrowLeft,
  ChevronRight,
  Building2,
} from "lucide-react";

interface OptionTile {
  name: string;
  description: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
}

interface CategorySection {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  accentGradient: string;
  tiles: OptionTile[];
}

const CATEGORIES: CategorySection[] = [
  {
    title: "EVALUATION QUALITY",
    subtitle: "AI-driven anomaly detection, integrity checks, and moderation controls",
    icon: ShieldCheck,
    accentGradient: "from-purple-500 to-indigo-600",
    tiles: [
      {
        name: "Unchecked Answer Detection",
        description: "Scans supplementary pages for unrecorded answers or missed pages.",
        href: "/anomalies",
        icon: EyeOff,
        badge: "Active QA",
        badgeColor: "bg-red-50 text-red-700 border-red-200",
      },
      {
        name: "Marking Anomalies",
        description: "Identifies summation slips and statistical score deviations.",
        href: "/anomalies",
        icon: AlertTriangle,
        badge: "Real-time",
        badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
      },
      {
        name: "AI Quality Monitor",
        description: "Continuous audit tracking evaluation completeness and rigor.",
        href: "/quality",
        icon: Activity,
      },
      {
        name: "Examiner Consistency",
        description: "Evaluator agreement metrics, grade distribution, and speed telemetry.",
        href: "/analytics",
        icon: GitPullRequest,
      },
      {
        name: "Academic Integrity Detection",
        description: "Detects pattern copying, multi-student similarity, and handwriting anomalies.",
        href: "/anomalies",
        icon: ShieldAlert,
      },
      {
        name: "Smart Moderation",
        description: "Rule-based score normalization and institutional curve moderation.",
        href: "/moderation",
        icon: SlidersHorizontal,
      },
    ],
  },
  {
    title: "HUMAN REVIEW",
    subtitle: "Expert examiner workflows, dispute resolution, and review queues",
    icon: UserCheck,
    accentGradient: "from-sky-500 to-blue-600",
    tiles: [
      {
        name: "Human Review Queue",
        description: "Priority queue of borderline scripts and ambiguous student answers.",
        href: "/evaluation",
        icon: UserCheck,
        badge: "18 Pending",
        badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      },
      {
        name: "Low Confidence Answers",
        description: "Handwriting OCR or reasoning hypotheses falling below 65% confidence.",
        href: "/evaluation",
        icon: AlertOctagon,
      },
      {
        name: "Exceptions",
        description: "Out-of-syllabus methods and novel derivation structures for manual inspection.",
        href: "/moderation",
        icon: AlertTriangle,
      },
      {
        name: "Disputes",
        description: "Student re-totaling requests and challenge resolution audit trails.",
        href: "/reevaluation",
        icon: Scale,
      },
      {
        name: "Re-evaluation",
        description: "Blind second-examiner re-evaluation and side-by-side variance analysis.",
        href: "/reevaluation",
        icon: RotateCcw,
      },
      {
        name: "Examiner Review",
        description: "Head examiner sample validation and quality sign-off portal.",
        href: "/examiners",
        icon: UserCog,
      },
    ],
  },
  {
    title: "ANALYTICS & INSIGHTS",
    subtitle: "Cohort learning gap analysis, score distributions, and reports",
    icon: BarChart3,
    accentGradient: "from-emerald-500 to-teal-600",
    tiles: [
      {
        name: "Examination Insights",
        description: "Cohort-level error taxonomy and AI-synthesized pedagogical summaries.",
        href: "/insights",
        icon: LineChart,
      },
      {
        name: "Question-wise Analysis",
        description: "Discrimination index, difficulty curve, and common pitfall detection.",
        href: "/analytics",
        icon: BarChart3,
      },
      {
        name: "Examiner Analytics",
        description: "Scoring velocity, AI acceptance rate, and fatigue monitoring.",
        href: "/analytics",
        icon: Users,
      },
      {
        name: "AI Evaluation Summary",
        description: "High-level performance KPIs and confidence calibration reports.",
        href: "/analytics",
        icon: FileSpreadsheet,
      },
      {
        name: "Student Performance Insights",
        description: "Strengths, weaknesses, and concept retention tracking.",
        href: "/insights",
        icon: GraduationCap,
      },
      {
        name: "Examination Reports",
        description: "Accreditation-ready grade sheets, transcripts, and statistical summaries.",
        href: "/reports",
        icon: FileText,
      },
    ],
  },
  {
    title: "AI EVALUATION SETUP",
    subtitle: "Rubric configurations, SymPy math rules, and digital examiner memory",
    icon: Cpu,
    accentGradient: "from-pink-500 to-rose-600",
    tiles: [
      {
        name: "Rubric Builder",
        description: "Create step-wise marking schemes with formula and concept criteria.",
        href: "/quality",
        icon: FileCheck2,
      },
      {
        name: "Approved Rubrics",
        description: "University-approved marking schemes locked for examination sessions.",
        href: "/memory",
        icon: BookmarkCheck,
      },
      {
        name: "Evaluation Rules",
        description: "Set deduction guidelines for units, significant figures, and steps.",
        href: "/memory",
        icon: ListChecks,
      },
      {
        name: "Digital Examiner Memory",
        description: "Teacher-approved alternative derivations and historical grading precedents.",
        href: "/memory",
        icon: Cpu,
        badge: "Live Memory",
        badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      },
      {
        name: "AI Evaluation Settings",
        description: "Configure confidence thresholds, OCR models, and review policies.",
        href: "/memory",
        icon: Settings2,
      },
      {
        name: "Subject Evaluation Engine",
        description: "Specialized evaluators for Physics, Mathematics, Chemistry, and Engineering.",
        href: "/evaluation",
        icon: Atom,
      },
    ],
  },
  {
    title: "EXAMINATION MANAGEMENT",
    subtitle: "Session orchestration, batch scanning, and publishing controls",
    icon: FolderKanban,
    accentGradient: "from-amber-500 to-orange-600",
    tiles: [
      {
        name: "Board & University Portal",
        description: "Centralized multi-subject evaluation tracking, teacher moderation, and 1-click publishing.",
        href: "/board-admin",
        icon: Building2,
        badge: "Board Admin",
        badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      },
      {
        name: "Official Student Result Portal",
        description: "Candidate marksheet lookup portal with verified multi-subject statement of marks.",
        href: "/student-portal",
        icon: GraduationCap,
        badge: "Public Portal",
        badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      },
      {
        name: "Active Examinations",
        description: "Live batches currently in evaluation and moderation.",
        href: "/examinations",
        icon: FolderKanban,
      },
      {
        name: "Completed Examinations",
        description: "Archived sessions with finalized scores and signed audit records.",
        href: "/examinations",
        icon: CheckCircle2,
      },
      {
        name: "Result Processing",
        description: "Grade boundary computation, moderation curves, and GPA calculations.",
        href: "/results",
        icon: Award,
      },
      {
        name: "Reports & Export",
        description: "Export CSV/PDF gazette lists, student marksheets, and ERP feeds.",
        href: "/reports",
        icon: DownloadCloud,
      },
      {
        name: "Audit Trail",
        description: "Immutable cryptographically verifiable record of all mark changes.",
        href: "/anomalies",
        icon: History,
      },
      {
        name: "Examination History",
        description: "Multi-year historical cohort comparison and trend analysis.",
        href: "/examinations",
        icon: Clock,
      },
    ],
  },
  {
    title: "EXAMINER TOOLS",
    subtitle: "Dedicated workspaces, mobile review, and feedback channels",
    icon: Smartphone,
    accentGradient: "from-violet-500 to-purple-600",
    tiles: [
      {
        name: "Mobile Examiner Review",
        description: "Optimized responsive interface for rapid on-the-go review.",
        href: "/evaluation",
        icon: Smartphone,
      },
      {
        name: "Examiner Dashboard",
        description: "Personalized script quota, velocity targets, and daily progress.",
        href: "/examiners",
        icon: LayoutDashboard,
      },
      {
        name: "AI Recommendations",
        description: "Step-by-step reasoning evidence with deterministic math proofs.",
        href: "/evaluation",
        icon: Sparkles,
      },
      {
        name: "Evaluation History",
        description: "Personal log of all scripts graded and approved during the session.",
        href: "/evaluation",
        icon: History,
      },
      {
        name: "Feedback & Corrections",
        description: "Submit rubric adjustments and alternative derivations to Head Examiner.",
        href: "/reevaluation",
        icon: MessageSquareDiff,
      },
      {
        name: "Examiner Notifications",
        description: "Session deadlines, quota updates, and moderation circulars.",
        href: "/anomalies",
        icon: BellRing,
      },
    ],
  },
];

export default function MoreOptionsPage() {
  return (
    <div className="desk-mat min-h-screen text-stone-900 font-sans antialiased selection:bg-amber-300 selection:text-stone-900 p-3 sm:p-6 lg:p-10 relative overflow-x-hidden">
      {/* ── Ruled Notebook Sheet Container ── */}
      <div className="max-w-7xl mx-auto ruled-paper border-2 border-stone-800 rounded-3xl shadow-[10px_10px_0px_0px_rgba(28,25,23,0.9)] p-6 sm:p-10 relative">
        {/* Washi Tape Corner Accents */}
        <div className="washi-tape washi-tape-yellow absolute -top-3.5 left-12 w-32 h-6 rotate-[-2deg] pointer-events-none" />
        <div className="washi-tape washi-tape-blue absolute -top-3.5 right-16 w-28 h-6 rotate-[3deg] pointer-events-none" />

        {/* Top Navigation Bar */}
        <header className="border-b-2 border-stone-800 pb-6 mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-xl bg-stone-900 text-amber-300 border-2 border-stone-900 flex items-center justify-center font-black text-xl shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] group-hover:scale-105 transition-transform">
              E
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black tracking-tight text-stone-900">
                  PARIKSHAK
                </span>
                <span className="font-pixel text-[10px] text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded border border-amber-400">
                  EXPANDED TOOLS
                </span>
              </div>
              <p className="text-xs font-handwriting text-stone-600 text-base">
                AI Evaluation Modules &amp; Board Governance Suite
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/board-admin"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#fefae0] hover:bg-amber-100 text-stone-900 text-xs font-extrabold border-2 border-stone-800 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)] transition"
            >
              <Building2 className="w-4 h-4 text-stone-900" />
              <span>Board Admin</span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs font-extrabold border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition"
            >
              <ArrowLeft className="w-4 h-4 text-amber-300" />
              <span>Back to Overview</span>
            </Link>
          </div>
        </header>

        {/* Page Header */}
        <div className="space-y-2 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border-2 border-stone-800 text-xs font-extrabold text-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Institutional Examination Toolbox
          </div>
          <h1 className="text-3xl font-black text-stone-900 tracking-tight">
            More Options &amp; Specialized Workspaces
          </h1>
          <p className="text-sm font-handwriting text-stone-600 text-lg max-w-3xl leading-snug">
            Access specific audit logs, examiner velocity tracking, rubric schema builders, and moderation queues.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="space-y-10">
          {CATEGORIES.map((category) => {
            const CatIcon = category.icon;
            return (
              <section key={category.title} className="space-y-4">
                {/* Category Header */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-stone-900 text-amber-300 border-2 border-stone-900 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]">
                    <CatIcon className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-stone-900 tracking-tight">
                      {category.title}
                    </h2>
                    <p className="text-xs text-stone-600 font-medium">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Tiles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.tiles.map((tile) => {
                    const TileIcon = tile.icon;
                    return (
                      <Link
                        key={tile.name}
                        href={tile.href}
                        className="group bg-white/90 p-5 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="w-10 h-10 rounded-xl bg-stone-100 group-hover:bg-amber-100 text-stone-800 flex items-center justify-center border-2 border-stone-800 transition-colors">
                              <TileIcon className="w-5 h-5 text-stone-800" />
                            </div>
                            {tile.badge && (
                              <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full border-2 border-stone-800 bg-amber-200 text-stone-900">
                                {tile.badge}
                              </span>
                            )}
                          </div>
                          <div>
                            <h3 className="text-sm font-black text-stone-900 group-hover:text-amber-900 transition-colors flex items-center gap-1.5">
                              {tile.name}
                            </h3>
                            <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                              {tile.description}
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 mt-3 border-t-2 border-stone-200 flex items-center justify-between text-xs font-black text-stone-800 group-hover:text-amber-900">
                          <span>Open Module</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
