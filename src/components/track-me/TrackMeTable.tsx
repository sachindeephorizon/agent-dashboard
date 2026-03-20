import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TrackMeSession {
  name: string;
  plan: string;
  lastLocation: string;
  lastTime: string;
  sessionDuration: string;
  endsAt: string;
  nextCheckIn: string;
  nextCheckInUrgency: "overdue" | "due-soon" | "on-track";
  interval: string;
  history: ("ok" | "missed")[];
  status: "Missed" | "Due soon" | "On track";
}

interface TrackMeTableProps {
  sessions: TrackMeSession[];
}

const urgencyColors = {
  overdue: "text-red-400",
  "due-soon": "text-amber-400",
  "on-track": "text-emerald-400",
};

const statusStyles = {
  Missed: "bg-red-500/15 text-red-400",
  "Due soon": "bg-amber-500/15 text-amber-400",
  "On track": "bg-emerald-500/15 text-emerald-400",
};

const borderColors = {
  Missed: "border-l-red-500",
  "Due soon": "border-l-amber-400",
  "On track": "border-l-emerald-500",
};

export function TrackMeTable({ sessions }: TrackMeTableProps) {
  return (
    <div className="rounded-xl border border-zinc-800 overflow-hidden">
      {/* Header row */}
      <div className="grid grid-cols-[2fr_2fr_1.5fr_1.5fr_1fr_1.5fr_1.5fr] gap-2 px-5 py-2.5 bg-zinc-900 border-b border-zinc-800">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">User</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Last Location</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Session Time</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Next Check-in</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Interval</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">History</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Status</span>
      </div>

      {/* Rows */}
      {sessions.map((session, idx) => (
        <div
          key={idx}
          className={cn(
            "grid grid-cols-[2fr_2fr_1.5fr_1.5fr_1fr_1.5fr_1.5fr] gap-2 items-center px-5 py-3 border-b border-zinc-800/50 last:border-b-0 border-l-4",
            borderColors[session.status]
          )}
        >
          {/* User */}
          <div>
            <p className="text-sm font-medium text-zinc-100">{session.name}</p>
            <p className="text-[11px] text-zinc-500">{session.plan}</p>
          </div>

          {/* Last Location */}
          <div>
            <p className="text-sm text-zinc-300">{session.lastLocation}</p>
            <p className="text-[11px] text-zinc-500">Last: {session.lastTime}</p>
          </div>

          {/* Session Time */}
          <div>
            <p className="text-sm text-zinc-300">{session.sessionDuration}</p>
            <p className="text-[11px] text-zinc-500">ends {session.endsAt}</p>
          </div>

          {/* Next Check-in */}
          <p className={cn("text-sm font-medium", urgencyColors[session.nextCheckInUrgency])}>
            {session.nextCheckIn}
          </p>

          {/* Interval */}
          <p className="text-sm text-zinc-400">{session.interval}</p>

          {/* History */}
          <div className="flex items-center gap-1">
            {session.history.map((h, i) => (
              h === "ok" ? (
                <Check key={i} className="w-4 h-4 text-emerald-400" />
              ) : (
                <X key={i} className="w-4 h-4 text-red-400" />
              )
            ))}
          </div>

          {/* Status */}
          <div>
            <span className={cn(
              "inline-block rounded-md px-3 py-1 text-xs font-semibold w-full text-center",
              statusStyles[session.status]
            )}>
              {session.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
