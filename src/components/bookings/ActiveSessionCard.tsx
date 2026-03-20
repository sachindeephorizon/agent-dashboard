import { SectionCard } from "@/components/ui/SectionCard";
import { InfoItem } from "@/components/ui/InfoItem";
import { Badge } from "@/components/ui/badge";
import { Phone, MapPin } from "lucide-react";

export interface ActiveSession {
  clientName: string;
  guardName: string;
  guardId: string;
  currentLocation: string;
  sessionEnds: string;
  guardStatus: string;
  lastGpsPing: string;
  elapsed: string;
}

interface ActiveSessionCardProps {
  session: ActiveSession;
}

export function ActiveSessionCard({ session }: ActiveSessionCardProps) {
  return (
    <SectionCard>
      {/* Top badge row */}
      <div className="flex items-center gap-3 mb-3">
        <Badge variant="live" className="text-[10px]">Live Session</Badge>
        <span className="text-sm font-mono text-zinc-400">{session.elapsed} elapsed</span>
      </div>

      <div className="flex items-start justify-between gap-4">
        {/* Left: session info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-zinc-100">{session.clientName}</h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            Guard: {session.guardName} &middot; ID: {session.guardId}
          </p>

          <div className="grid grid-cols-2 gap-y-3 gap-x-8 mt-4">
            <InfoItem label="Current Location" value={session.currentLocation} />
            <InfoItem label="Session Ends" value={session.sessionEnds} />
            <InfoItem
              label="Guard Status"
              value={
                <span className="flex items-center gap-1.5">
                  {session.guardStatus}
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                </span>
              }
              valueClassName="text-emerald-400"
            />
            <InfoItem label="Last GPS Ping" value={session.lastGpsPing} />
          </div>
        </div>

        {/* Right: map placeholder + actions */}
        <div className="flex flex-col items-center gap-3 shrink-0">
          <div className="w-28 h-20 rounded-lg bg-zinc-800 flex items-center justify-center overflow-hidden relative">
            <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-emerald-900 to-zinc-900" />
            <div className="relative flex flex-col items-center gap-1">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span className="text-[9px] text-zinc-400">Live tracking</span>
            </div>
          </div>
          <button className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-600 hover:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors w-full">
            <Phone className="w-3 h-3" /> Contact Guard
          </button>
          <button className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-600 hover:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors w-full">
            <Phone className="w-3 h-3" /> Contact Client
          </button>
        </div>
      </div>
    </SectionCard>
  );
}
