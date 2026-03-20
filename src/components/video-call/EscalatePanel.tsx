"use client";

import { ShieldAlert, HeartPulse, Flame } from "lucide-react";
import { useEscalation } from "@/context/EscalationContext";

export function EscalatePanel() {
  const { openEscalation } = useEscalation();

  return (
    <div className="space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Escalate</p>

      <button
        onClick={() => openEscalation("police")}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-4 py-2.5 text-sm font-medium text-white transition-colors"
      >
        <ShieldAlert className="w-4 h-4" />
        Police
      </button>
      <button
        onClick={() => openEscalation("ambulance")}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-600 px-4 py-2.5 text-sm font-medium text-white transition-colors"
      >
        <HeartPulse className="w-4 h-4" />
        Ambulance / Health
      </button>
      <button
        onClick={() => openEscalation("fire")}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2.5 text-sm font-medium text-white transition-colors"
      >
        <Flame className="w-4 h-4" />
        Fire
      </button>
    </div>
  );
}
