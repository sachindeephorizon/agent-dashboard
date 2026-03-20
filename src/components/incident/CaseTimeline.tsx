"use client";

import { useState } from "react";
import { SectionCard } from "@/components/ui/SectionCard";
import { cn } from "@/lib/utils";
import { AlertCircle, Bot, User } from "lucide-react";

interface TimelineEntry {
  time: string;
  title: string;
  description?: string;
  type: "info" | "warning" | "error" | "success" | "ai" | "agent";
}

interface CaseTimelineProps {
  entries: TimelineEntry[];
  onAddNote?: (note: string) => void;
}

const typeIcons = {
  error: <AlertCircle className="w-3.5 h-3.5 text-red-400" />,
  warning: <AlertCircle className="w-3.5 h-3.5 text-amber-400" />,
  ai: <Bot className="w-3.5 h-3.5 text-violet-400" />,
  agent: <User className="w-3.5 h-3.5 text-blue-400" />,
  info: <AlertCircle className="w-3.5 h-3.5 text-blue-400" />,
  success: <AlertCircle className="w-3.5 h-3.5 text-emerald-400" />,
};

const typeBg = {
  error: "bg-red-500/15 border-red-500/30",
  warning: "bg-amber-500/15 border-amber-500/30",
  ai: "bg-violet-500/15 border-violet-500/30",
  agent: "bg-blue-500/15 border-blue-500/30",
  info: "bg-blue-500/15 border-blue-500/30",
  success: "bg-emerald-500/15 border-emerald-500/30",
};

export function CaseTimeline({ entries, onAddNote }: CaseTimelineProps) {
  const [note, setNote] = useState("");

  const handleSave = () => {
    if (note.trim()) {
      onAddNote?.(note.trim());
      setNote("");
    }
  };

  return (
    <SectionCard title="Case Timeline">
      <div className="space-y-5">
        {entries.map((entry, idx) => (
          <div key={idx} className="flex items-start gap-3">
            {/* Icon */}
            <div
              className={cn(
                "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border",
                typeBg[entry.type]
              )}
            >
              {typeIcons[entry.type]}
            </div>

            {/* Content */}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-zinc-100">{entry.title}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{entry.time}</p>
              {entry.description && (
                <p className="text-xs text-zinc-400 mt-1">{entry.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Note */}
      <div className="mt-6 pt-5 border-t border-zinc-800">
        <p className="text-sm font-semibold text-zinc-100 mb-2">Add Note</p>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add case notes..."
          rows={2}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm text-zinc-200 placeholder-zinc-500 transition focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500/30 resize-none"
        />
        <button
          onClick={handleSave}
          className="mt-2 rounded-lg border border-zinc-600 px-4 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-zinc-100"
        >
          Save Note
        </button>
      </div>
    </SectionCard>
  );
}
