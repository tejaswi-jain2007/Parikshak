import React from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";

interface TimelineItem {
  id: string;
  label: string;
  status: "completed" | "active" | "pending";
  detail?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  direction?: "vertical" | "horizontal";
  className?: string;
}

export default function Timeline({ items, direction = "vertical", className }: TimelineProps) {
  if (direction === "horizontal") {
    return (
      <div className={cn("flex items-center gap-0 w-full overflow-x-auto", className)}>
        {items.map((item, i) => (
          <React.Fragment key={item.id}>
            <div className="flex flex-col items-center min-w-[100px]">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all",
                item.status === "completed" ? "bg-emerald-500 border-emerald-500 text-white" :
                item.status === "active" ? "bg-indigo-500 border-indigo-500 text-white" :
                "bg-white border-slate-300 text-slate-400"
              )}>
                {item.status === "completed" ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : item.status === "active" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Circle className="w-4 h-4" />
                )}
              </div>
              <p className={cn(
                "text-xs font-medium mt-2 text-center max-w-[90px]",
                item.status === "completed" ? "text-emerald-700" :
                item.status === "active" ? "text-indigo-700" :
                "text-slate-400"
              )}>
                {item.label}
              </p>
              {item.detail && (
                <p className="text-[10px] text-slate-400 mt-0.5 text-center">{item.detail}</p>
              )}
            </div>
            {i < items.length - 1 && (
              <div className={cn(
                "flex-1 h-0.5 min-w-[20px] mx-1",
                item.status === "completed" ? "bg-emerald-400" : "bg-slate-200"
              )} />
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("space-y-0", className)}>
      {items.map((item, i) => (
        <div key={item.id} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center border-2 flex-shrink-0 transition-all",
              item.status === "completed" ? "bg-emerald-500 border-emerald-500 text-white" :
              item.status === "active" ? "bg-indigo-500 border-indigo-500 text-white" :
              "bg-white border-slate-300 text-slate-400"
            )}>
              {item.status === "completed" ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : item.status === "active" ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Circle className="w-3.5 h-3.5" />
              )}
            </div>
            {i < items.length - 1 && (
              <div className={cn(
                "w-0.5 flex-1 min-h-[24px]",
                item.status === "completed" ? "bg-emerald-400" : "bg-slate-200"
              )} />
            )}
          </div>
          <div className="pb-6">
            <p className={cn(
              "text-sm font-medium",
              item.status === "completed" ? "text-emerald-700" :
              item.status === "active" ? "text-indigo-700" :
              "text-slate-400"
            )}>
              {item.label}
            </p>
            {item.detail && (
              <p className="text-xs text-slate-400 mt-0.5">{item.detail}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
