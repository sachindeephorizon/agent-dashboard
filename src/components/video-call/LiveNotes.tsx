"use client";

import { useState } from "react";

interface LiveNotesProps {
  onSave?: (note: string) => void;
}

export function LiveNotes({ onSave }: LiveNotesProps) {
  const [note, setNote] = useState("");

  const handleSave = () => {
    if (note.trim()) {
      onSave?.(note.trim());
      setNote("");
    }
  };

  return (
    <div className="space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Live Notes</p>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Notes during call..."
        rows={4}
        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-200 placeholder-zinc-500 transition focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500/30 resize-none"
      />
    </div>
  );
}
