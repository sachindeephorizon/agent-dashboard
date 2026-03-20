import { Badge } from "@/components/ui/badge";
import { Bot } from "lucide-react";

export interface ActiveIncident {
  severity: "critical" | "high" | "medium";
  type: string;
  name: string;
  location: string;
  assignedTo: string;
  timeAgo: string;
  aiNote?: string;
}

interface ActiveIncidentsListProps {
  incidents: ActiveIncident[];
}

const severityVariant = {
  critical: "critical" as const,
  high: "high" as const,
  medium: "medium" as const,
};

export function ActiveIncidentsList({ incidents }: ActiveIncidentsListProps) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-3">
        All Active Incidents
      </p>
      <div className="space-y-3">
        {incidents.map((incident, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-3 space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant={severityVariant[incident.severity]}>
                  {incident.severity}
                </Badge>
                <span className="text-sm font-medium text-zinc-200">{incident.type}</span>
              </div>
              <span className="text-[11px] text-zinc-500">{incident.timeAgo}</span>
            </div>
            <p className="text-sm text-zinc-300">{incident.name}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">{incident.location}</span>
              <span className="text-xs text-zinc-500">— {incident.assignedTo}</span>
            </div>
            {incident.aiNote && (
              <div className="flex items-center gap-1.5 text-xs text-blue-400">
                <Bot className="w-3 h-3" />
                <span>AI: {incident.aiNote}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
