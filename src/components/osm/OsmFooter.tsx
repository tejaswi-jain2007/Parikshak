"use client";

import React from "react";
import Link from "next/link";

interface OsmFooterProps {
  onOpenRubrics?: () => void;
  onOpenSettings?: () => void;
}

export default function OsmFooter({
  onOpenRubrics,
  onOpenSettings,
}: OsmFooterProps) {
  return (
    <footer
      className="bg-white/75 backdrop-blur-md border-t border-white/60 py-6 mt-12"
      data-purpose="portal-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <span className="font-bold text-slate-800">OSM EasyEval</span>
          <span>•</span>
          <span>Made with care for university evaluators and educators</span>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
          <button
            onClick={onOpenRubrics}
            className="hover:text-slate-900 transition cursor-pointer"
          >
            Marking Guidelines
          </button>
          <button
            onClick={onOpenSettings}
            className="hover:text-slate-900 transition cursor-pointer"
          >
            Accessibility
          </button>
          <span className="text-slate-500">
            System Status:{" "}
            <span className="text-emerald-600 font-bold">100% Operational</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
