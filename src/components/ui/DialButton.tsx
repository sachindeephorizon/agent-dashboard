"use client";

import { useState } from "react";
import { Phone, Loader2, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface DialButtonProps {
  number: string;
  className?: string;
}

export function DialButton({ number, className }: DialButtonProps) {
  const [state, setState] = useState<"idle" | "dialing" | "called">("idle");

  const handleDial = () => {
    if (state === "dialing") return;
    setState("dialing");
    setTimeout(() => {
      setState("called");
    }, 2000);
  };

  return (
    <button
      onClick={handleDial}
      disabled={state === "dialing"}
      className={cn(
        "flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
        state === "idle" && "bg-emerald-500 hover:bg-emerald-600 text-white",
        state === "dialing" && "bg-amber-500 text-white cursor-wait",
        state === "called" && "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 cursor-pointer",
        className
      )}
    >
      {state === "idle" && (
        <>
          <Phone className="w-3 h-3" /> Dial
        </>
      )}
      {state === "dialing" && (
        <>
          <Loader2 className="w-3 h-3 animate-spin" /> Dialing...
        </>
      )}
      {state === "called" && (
        <>
          <Check className="w-3 h-3" /> Called
        </>
      )}
    </button>
  );
}
