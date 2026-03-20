import { CommandHeader } from "@/components/dashboard/CommandHeader";
import { AlertQueue } from "@/components/dashboard/AlertQueue";
import { TrackMeSessions } from "@/components/dashboard/TrackMeSessions";
import { ProtectionSessions } from "@/components/dashboard/ProtectionSessions";
import { IncomingRequests } from "@/components/dashboard/IncomingRequests";
import { ShiftStats } from "@/components/dashboard/ShiftStats";
import { AIVerification } from "@/components/dashboard/AIVerification";
import { ScheduleCheckins } from "@/components/dashboard/ScheduleCheckins";

export default function AgentHomePage() {
  return (
    <>
    <CommandHeader />
    <div className="grid grid-cols-[320px_1fr_280px] gap-4 p-4 h-full">
      {/* Left Column - Alert Queue */}
      <div className="overflow-y-auto">
        <AlertQueue />
      </div>

      {/* Center Column */}
      <div className="flex flex-col gap-4 overflow-y-auto">
        <TrackMeSessions />
        <ProtectionSessions />
        <IncomingRequests />
      </div>

      {/* Right Column - Stats */}
      <div className="flex flex-col gap-4 overflow-y-auto">
        <ShiftStats />
        <AIVerification />
        <ScheduleCheckins />
      </div>
    </div>
    </>
  );
}
