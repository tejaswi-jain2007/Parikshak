import React from "react";
import { cn, getRiskColor } from "@/lib/utils";
import { AlertCircle, AlertTriangle, Info, XCircle } from "lucide-react";

interface AlertCardProps {
  severity: "info" | "warning" | "critical";
  title?: string;
  question: string;
  examiner?: string;
  confidence: number;
  reason: string;
  onReview?: () => void;
  className?: string;
}

const severityConfig = {
  info: { icon: Info, bg: "bg-blue-50", border: "border-blue-200", iconColor: "text-blue-500", title: "Info" },
  warning: { icon: AlertTriangle, bg: "bg-amber-50", border: "border-amber-200", iconColor: "text-amber-500", title: "Warning" },
  critical: { icon: XCircle, bg: "bg-red-50", border: "border-red-200", iconColor: "text-red-500", title: "Critical" },
};

export default function AlertCard({ severity, title, question, examiner, confidence, reason, onReview, className }: AlertCardProps) {
  const config = severityConfig[severity];
  const Icon = config.icon;

  return (
    <div className={cn(
      "rounded-xl border p-4",
      config.bg, config.border,
      className
    )}>
      <div className="flex items-start gap-3">
        <Icon className={cn("w-5 h-5 mt-0.5 flex-shrink-0", config.iconColor)} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={cn(
              "text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full border",
              getRiskColor(severity === "critical" ? "high" : severity)
            )}>
              {title || config.title}
            </span>
            <span className="text-sm font-semibold text-slate-700">{question}</span>
            {examiner && <span className="text-xs text-slate-500">• {examiner}</span>}
          </div>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{reason}</p>
          <div className="flex items-center gap-3 mt-3">
            <span className="text-xs text-slate-500">AI Confidence: <strong>{confidence}%</strong></span>
            {onReview && (
              <button
                onClick={onReview}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                Review →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
