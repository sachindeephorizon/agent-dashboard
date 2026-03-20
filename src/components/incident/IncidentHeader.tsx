"use client";

import { BackButton } from "@/components/ui/BackButton";
import { Badge } from "@/components/ui/badge";
import { useEscalation } from "@/context/EscalationContext";

interface IncidentHeaderProps {
  incidentId: string;
  type: string;
  openedAgo: string;
  assignedTo: string;
  status: "In Progress" | "Resolved" | "Escalated" | "New";
}

const statusVariant = {
  "In Progress": "warning" as const,
  "Resolved": "success" as const,
  "Escalated": "critical" as const,
  "New": "muted" as const,
};

export function IncidentHeader({
  incidentId,
  type,
  openedAgo,
  assignedTo,
  status,
}: IncidentHeaderProps) {
  const { openEscalation } = useEscalation();

  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <BackButton href="/dashboard" className="mb-3" />
        <h1 className="text-lg font-bold text-zinc-100">
          Incident #{incidentId} &middot; {type}
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Opened {openedAgo} &middot; Assigned to {assignedTo}
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <Badge variant={statusVariant[status]}>{status}</Badge>
        <button
          onClick={() => openEscalation(null)}
          className="rounded-lg bg-red-600 hover:bg-red-700 px-4 py-1.5 text-xs font-semibold text-white transition-colors"
        >
          Escalate
        </button>
      </div>
    </div>
  );
}
