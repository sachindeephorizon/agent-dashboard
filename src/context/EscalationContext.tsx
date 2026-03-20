"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { EscalationModal, type EscalationCategory } from "@/components/escalation/EscalationModal";

interface EscalationContextValue {
  openEscalation: (category?: EscalationCategory) => void;
  closeEscalation: () => void;
}

const EscalationContext = createContext<EscalationContextValue | null>(null);

export function useEscalation() {
  const ctx = useContext(EscalationContext);
  if (!ctx) throw new Error("useEscalation must be used within EscalationProvider");
  return ctx;
}

export function EscalationProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState<EscalationCategory>(null);

  const openEscalation = useCallback((category: EscalationCategory = null) => {
    setHighlight(category);
    setOpen(true);
  }, []);

  const closeEscalation = useCallback(() => {
    setOpen(false);
    setHighlight(null);
  }, []);

  return (
    <EscalationContext.Provider value={{ openEscalation, closeEscalation }}>
      {children}
      <EscalationModal open={open} onClose={closeEscalation} highlightCategory={highlight} />
    </EscalationContext.Provider>
  );
}
