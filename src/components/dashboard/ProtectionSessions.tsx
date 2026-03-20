import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield } from "lucide-react";

interface ProtectionSession {
  id: string;
  name: string;
  guard: string;
  location: string;
  isLive: boolean;
  timer: string;
}

const sessions: ProtectionSession[] = [
  {
    id: "1",
    name: "Arjun Gogoi",
    guard: "Ranjit Singh",
    location: "Hotel Radisson, GHY",
    isLive: true,
    timer: "01:22:14",
  },
];

export function ProtectionSessions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Protection Sessions</CardTitle>
        <span className="text-xs text-zinc-400">{sessions.length} live</span>
      </CardHeader>

      <div className="space-y-3">
        {sessions.map((s) => (
          <div
            key={s.id}
            className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800/50"
          >
            <div className="w-9 h-9 rounded-full bg-zinc-700 flex items-center justify-center">
              <Shield className="w-4 h-4 text-zinc-300" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-zinc-200">{s.name}</p>
              <p className="text-xs text-zinc-500">
                Guard: {s.guard} &middot; {s.location}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              {s.isLive && <Badge variant="live">Live</Badge>}
              <span className="text-xs text-zinc-400 font-mono">{s.timer}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
