import React from "react";
import { cn, getConfidenceColor, getConfidenceBgColor, getConfidenceLabel } from "@/lib/utils";
import { ShieldCheck, ShieldAlert, ShieldX, Shield } from "lucide-react";

interface ConfidenceBadgeProps {
  confidence: number;
  showLabel?: boolean;
  showIcon?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function ConfidenceBadge({ confidence, showLabel = true, showIcon = true, size = "md", className }: ConfidenceBadgeProps) {
  const Icon = confidence >= 85 ? ShieldCheck : confidence >= 70 ? Shield : confidence >= 50 ? ShieldAlert : ShieldX;

  const sizeClasses = {
    sm: "px-2 py-0.5 text-[10px] gap-1",
    md: "px-3 py-1 text-xs gap-1.5",
    lg: "px-4 py-1.5 text-sm gap-2",
  };

  return (
    <div className={cn(
      "inline-flex items-center border rounded-full font-semibold",
      getConfidenceBgColor(confidence),
      getConfidenceColor(confidence),
      sizeClasses[size],
      className
    )}>
      {showIcon && <Icon className={size === "sm" ? "w-3 h-3" : size === "md" ? "w-3.5 h-3.5" : "w-4 h-4"} />}
      <span>{confidence}%</span>
      {showLabel && <span className="font-medium opacity-80">— {getConfidenceLabel(confidence)}</span>}
    </div>
  );
}

// ── Large confidence display for evaluation panel ──
export function ConfidenceDisplay({ confidence, className }: { confidence: number; className?: string }) {
  return (
    <div className={cn("text-center", className)}>
      <div className={cn("text-4xl font-bold", getConfidenceColor(confidence))}>
        {confidence}%
      </div>
      <p className={cn("text-sm font-medium mt-1", getConfidenceColor(confidence))}>
        {getConfidenceLabel(confidence)}
      </p>
    </div>
  );
}

// ── Confidence breakdown bars ──
export function ConfidenceBreakdown({ breakdown, className }: {
  breakdown: { label: string; value: number }[];
  className?: string;
}) {
  return (
    <div className={cn("space-y-3", className)}>
      {breakdown.map((item) => (
        <div key={item.label}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-slate-600">{item.label}</span>
            <span className={cn("text-sm font-semibold", getConfidenceColor(item.value))}>{item.value}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                item.value >= 85 ? "bg-emerald-500" :
                item.value >= 70 ? "bg-amber-500" :
                item.value >= 50 ? "bg-orange-500" : "bg-red-500"
              )}
              style={{ width: `${item.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
