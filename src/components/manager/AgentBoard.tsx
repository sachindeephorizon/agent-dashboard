import { cn } from "@/lib/utils";

export interface AgentData {
  name: string;
  status: "On video call" | "Handling incident" | "Available" | "On break";
  resolved: number;
  active: number;
  avgTime: string;
}

interface AgentBoardProps {
  shift: string;
  agents: AgentData[];
}

const statusStyles = {
  "On video call": "text-red-400",
  "Handling incident": "text-amber-400",
  "Available": "text-emerald-400",
  "On break": "text-zinc-400",
};

const statusDot = {
  "On video call": "bg-red-400",
  "Handling incident": "bg-amber-400",
  "Available": "bg-emerald-400",
  "On break": "bg-zinc-400",
};

const borderColor = {
  "On video call": "border-l-red-500",
  "Handling incident": "border-l-amber-500",
  "Available": "border-l-emerald-500",
  "On break": "border-l-zinc-500",
};

export function AgentBoard({ shift, agents }: AgentBoardProps) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-3">
        Agent Board — {shift}
      </p>
      <div className="grid grid-cols-3 gap-3">
        {agents.map((agent, idx) => (
          <div
            key={idx}
            className={cn(
              "rounded-lg border border-zinc-800 bg-zinc-900 border-l-4 p-4",
              borderColor[agent.status]
            )}
          >
            <div className="mb-3">
              <p className="text-sm font-semibold text-zinc-100">{agent.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className={cn("w-1.5 h-1.5 rounded-full", statusDot[agent.status])} />
                <span className={cn("text-xs", statusStyles[agent.status])}>{agent.status}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-lg font-bold text-zinc-100">{agent.resolved}</p>
                <p className="text-[10px] uppercase tracking-wider text-zinc-500">Resolved</p>
              </div>
              <div>
                <p className="text-lg font-bold text-zinc-100">{agent.active}</p>
                <p className="text-[10px] uppercase tracking-wider text-zinc-500">Active</p>
              </div>
              <div>
                <p className="text-lg font-bold text-zinc-100">{agent.avgTime}</p>
                <p className="text-[10px] uppercase tracking-wider text-zinc-500">Avg</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
