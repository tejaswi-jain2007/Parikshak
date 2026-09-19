// ============================================================
// Parikshak — Utility Functions
// ============================================================

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getConfidenceColor(confidence: number): string {
  if (confidence >= 85) return "text-emerald-600";
  if (confidence >= 70) return "text-amber-600";
  if (confidence >= 50) return "text-orange-600";
  return "text-red-600";
}

export function getConfidenceBgColor(confidence: number): string {
  if (confidence >= 85) return "bg-emerald-50 border-emerald-200";
  if (confidence >= 70) return "bg-amber-50 border-amber-200";
  if (confidence >= 50) return "bg-orange-50 border-orange-200";
  return "bg-red-50 border-red-200";
}

export function getConfidenceLabel(confidence: number): string {
  if (confidence >= 85) return "High Confidence";
  if (confidence >= 70) return "Medium Confidence";
  if (confidence >= 50) return "Low Confidence";
  return "Critical — Human Review Required";
}

export function getRiskColor(risk: string): string {
  switch (risk) {
    case "critical": return "text-red-700 bg-red-50 border-red-200";
    case "high": return "text-red-600 bg-red-50 border-red-200";
    case "medium": return "text-amber-600 bg-amber-50 border-amber-200";
    case "low": return "text-emerald-600 bg-emerald-50 border-emerald-200";
    default: return "text-slate-600 bg-slate-50 border-slate-200";
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "completed":
    case "approved":
    case "evaluated":
    case "active":
    case "ready":
      return "text-emerald-700 bg-emerald-50 border-emerald-200";
    case "in-progress":
    case "evaluating":
    case "pending":
    case "in-review":
      return "text-blue-700 bg-blue-50 border-blue-200";
    case "review-required":
    case "investigating":
      return "text-amber-700 bg-amber-50 border-amber-200";
    case "error":
    case "rejected":
    case "critical":
      return "text-red-700 bg-red-50 border-red-200";
    default:
      return "text-slate-700 bg-slate-50 border-slate-200";
  }
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}

export function formatPercentage(value: number): string {
  return `${Math.round(value)}%`;
}

export function simulateDelay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
