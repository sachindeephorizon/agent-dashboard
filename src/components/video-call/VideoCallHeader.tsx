import { BackButton } from "@/components/ui/BackButton";
import { Badge } from "@/components/ui/badge";

interface VideoCallHeaderProps {
  userName: string;
  alertType: string;
  connectionStatus: string;
  agentName: string;
}

export function VideoCallHeader({
  userName,
  alertType,
  connectionStatus,
  agentName,
}: VideoCallHeaderProps) {
  return (
    <div className="flex items-center justify-between px-5 py-2.5 border-b border-zinc-800 bg-zinc-950/80">
      <div className="flex items-center gap-3">
        <BackButton href="/dashboard" />
        <Badge variant="live">LIVE</Badge>
        <span className="text-sm text-zinc-300">
          {alertType} — {userName}
        </span>
        <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-medium">
          {connectionStatus}
        </span>
      </div>
      <span className="text-xs text-zinc-500">Agent: {agentName}</span>
    </div>
  );
}
