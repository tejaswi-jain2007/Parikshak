import React from "react";
import { cn } from "@/lib/utils";
import { Cpu, CheckCircle2, AlertTriangle, XCircle, Loader2 } from "lucide-react";

type AIStatus = "online" | "evaluating" | "verified" | "warning" | "error" | "ready" | "generating";

interface AIStatusBadgeProps {
  status: AIStatus;
  label?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const statusConfig: Record<AIStatus, { icon: React.ElementType; text: string; colors: string; dotClass: string }> = {
  online: {
    icon: Cpu,
    text: "AI Evaluation Engine Online",
    colors: "bg-emerald-50 border-emerald-200 text-emerald-700",
    dotClass: "status-dot-online",
  },
  evaluating: {
    icon: Loader2,
    text: "AI Evaluating",
    colors: "bg-blue-50 border-blue-200 text-blue-700",
    dotClass: "status-dot-online",
  },
  verified: {
    icon: CheckCircle2,
    text: "AI Verified",
    colors: "bg-emerald-50 border-emerald-200 text-emerald-700",
    dotClass: "status-dot-online",
  },
  warning: {
    icon: AlertTriangle,
    text: "AI Warning",
    colors: "bg-amber-50 border-amber-200 text-amber-700",
    dotClass: "status-dot-warning",
  },
  error: {
    icon: XCircle,
    text: "AI Error",
    colors: "bg-red-50 border-red-200 text-red-700",
    dotClass: "status-dot-critical",
  },
  ready: {
    icon: Cpu,
    text: "AI Engine Ready",
    colors: "bg-emerald-50 border-emerald-200 text-emerald-700",
    dotClass: "status-dot-online",
  },
  generating: {
    icon: Loader2,
    text: "AI Generating",
    colors: "bg-indigo-50 border-indigo-200 text-indigo-700",
    dotClass: "status-dot-online",
  },
};

export default function AIStatusBadge({ status, label, className, size = "md" }: AIStatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  const sizeClasses = {
    sm: "px-2 py-1 text-[10px] gap-1.5",
    md: "px-3 py-1.5 text-xs gap-2",
    lg: "px-4 py-2 text-sm gap-2.5",
  };

  return (
    <div className={cn(
      "inline-flex items-center border rounded-full font-medium",
      config.colors,
      sizeClasses[size],
      className
    )}>
      <span className={cn("status-dot", config.dotClass)} />
      <Icon className={cn(
        "flex-shrink-0",
        size === "sm" ? "w-3 h-3" : size === "md" ? "w-3.5 h-3.5" : "w-4 h-4",
        status === "evaluating" || status === "generating" ? "animate-spin" : ""
      )} />
      <span>{label || config.text}</span>
    </div>
  );
}
