import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Session {
  id: string;
  name: string;
  location: string;
  interval: string;
  lastLoc: string;
  timeLeft: string;
  status: "missed" | "due" | "active";
  statusLabel?: string;
}

const sessions: Session[] = [
  {
    id: "1",
    name: "Priya Sharma",
    location: "Paltan Bazar",
    interval: "30-min intervals",
    lastLoc: "Last loc: 14:22",
    timeLeft: "1h 47m left",
    status: "missed",
    statusLabel: "Missed — 8m",
  },
  {
    id: "2",
    name: "Divya Nath",
    location: "GS Road",
    interval: "30-min intervals",
    lastLoc: "Last loc: 14:00",
    timeLeft: "2h 34m left",
    status: "due",
    statusLabel: "Due in 4m",
  },
  {
    id: "3",
    name: "Ritu Bora",
    location: "Fancy Bazar",
    interval: "Next: 18m",
    lastLoc: "Last: 14:12",
    timeLeft: "3h 12m left",
    status: "active",
  },
  {
    id: "4",
    name: "Kabita Das",
    location: "Chandmari",
    interval: "Next: 26m",
    lastLoc: "Last: 14:04",
    timeLeft: "0h 54m left",
    status: "active",
  },
];

const statusDot: Record<string, string> = {
  missed: "bg-red-500",
  due: "bg-amber-500",
  active: "bg-emerald-500",
};

export function TrackMeSessions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Track Me Sessions</CardTitle>
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-400">{sessions.length} active</span>
          <button className="text-xs text-blue-400 hover:text-blue-300">
            View All →
          </button>
        </div>
      </CardHeader>

      <div className="divide-y divide-zinc-800">
        {sessions.map((s) => (
          <div key={s.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
            <span className={cn("w-2 h-2 rounded-full shrink-0", statusDot[s.status])} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-zinc-200">{s.name}</span>
                {s.statusLabel && (
                  <Badge variant={s.status === "missed" ? "missed" : "due"}>
                    {s.statusLabel}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-zinc-500 truncate">
                {s.location} &middot; {s.lastLoc} &middot; {s.interval} &middot; {s.timeLeft}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
