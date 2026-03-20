import { Badge } from "@/components/ui/badge";
import { Phone, FileText } from "lucide-react";

interface VideoCallUser {
  initials: string;
  name: string;
  plan: string;
  location: string;
  tags: { label: string; variant: "critical" | "warning" | "success" | "muted" }[];
  emergencyContact: { name: string; phone: string };
  pastIncidents: number;
}

interface VideoCallUserPanelProps {
  user: VideoCallUser;
}

export function VideoCallUserPanel({ user }: VideoCallUserPanelProps) {
  return (
    <div className="space-y-3">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">User</p>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white shrink-0">
          {user.initials}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-zinc-100">{user.name}</p>
          <p className="text-xs text-zinc-500">{user.plan} &middot; {user.location}</p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {user.tags.map((tag) => (
          <Badge key={tag.label} variant={tag.variant} className="text-[10px]">
            {tag.label}
          </Badge>
        ))}
      </div>

      {/* Emergency contact */}
      <div className="flex items-center gap-1.5 text-xs text-zinc-400">
        <Phone className="w-3 h-3 text-red-400 shrink-0" />
        <span>Emergency contact: {user.emergencyContact.name} &middot; {user.emergencyContact.phone}</span>
      </div>

      {/* Past incidents */}
      <div className="flex items-center gap-1.5 text-xs text-zinc-400">
        <FileText className="w-3 h-3 shrink-0" />
        <span>Past incidents: {user.pastIncidents}</span>
      </div>
    </div>
  );
}
