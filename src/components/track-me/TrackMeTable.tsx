"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Check, X, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const LiveLocationMap = dynamic(
  () => import("./LiveLocationMap").then((mod) => mod.LiveLocationMap),
  { ssr: false, loading: () => <div className="h-[140px] rounded-lg bg-zinc-800 animate-pulse" /> }
);

export interface TrackMeSession {
  name: string;
  plan: string;
  lastLocation: string;
  lastTime: string;
  latitude: number;
  longitude: number;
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
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  return (
    <div className="rounded-xl border border-zinc-800 overflow-hidden">
      {/* Header row */}
      <div className="grid grid-cols-[2fr_2fr_1.5fr_1.5fr_1fr_1.5fr_1.2fr_auto] gap-2 px-5 py-2.5 bg-zinc-900 border-b border-zinc-800">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">User</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Last Location</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Session Time</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Next Check-in</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Interval</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">History</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Status</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Map</span>
      </div>

      {/* Rows */}
      {sessions.map((session, idx) => {
        const isExpanded = expandedIdx === idx;

        return (
          <div
            key={idx}
            className={cn(
              "border-b border-zinc-800/50 last:border-b-0 border-l-4",
              borderColors[session.status]
            )}
          >
            {/* Info grid */}
            <div className="grid grid-cols-[2fr_2fr_1.5fr_1.5fr_1fr_1.5fr_1.2fr_auto] gap-2 items-center px-5 py-3">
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

              {/* Show Live Map */}
              <button
                onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap",
                  isExpanded
                    ? "bg-blue-500/20 text-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.3)]"
                    : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-blue-400"
                )}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span className="text-xs font-medium">
                  {isExpanded ? "Hide Map" : "Show Live Map"}
                </span>
              </button>
            </div>

            {/* Expandable Map */}
            <div
              className={cn(
                "grid transition-all duration-300 ease-in-out",
                isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-4">
                  <div className="rounded-lg overflow-hidden border border-zinc-700/50">
                    {isExpanded && (
                      <LiveLocationMap
                        latitude={session.latitude}
                        longitude={session.longitude}
                        label={session.name}
                        height="320px"
                        zoom={16}
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-[11px] text-zinc-500">
                      {session.latitude.toFixed(5)}, {session.longitude.toFixed(5)} — {session.lastLocation}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
