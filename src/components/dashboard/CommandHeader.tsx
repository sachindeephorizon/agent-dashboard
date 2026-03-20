"use client";

import { Clock, ChevronDown } from "lucide-react";

export function CommandHeader() {
  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-zinc-800 bg-zinc-950/50">
      <div>
        <h1 className="text-lg font-semibold text-zinc-100">Command Centre</h1>
        <p className="text-xs text-zinc-500">
          Guwahati SOC &middot; Shift 2 &middot; 14:00 – 22:00
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-sm text-zinc-400">
          <Clock className="w-4 h-4" />
          <span>3h 42m left</span>
        </div>

        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600/20 text-emerald-400 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Available
          <ChevronDown className="w-3.5 h-3.5" />
        </button>

        <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-xs font-semibold text-zinc-200">
          RK
        </div>
      </div>
    </header>
  );
}
