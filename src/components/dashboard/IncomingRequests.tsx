import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone } from "lucide-react";

interface IncomingRequest {
  id: string;
  type: string;
  severity: "low" | "medium" | "high" | "critical";
  name: string;
  plan: string;
  location: string;
  timeAgo: string;
}

const requests: IncomingRequest[] = [
  {
    id: "1",
    type: "Audio Call Request",
    severity: "low",
    name: "Deepak Sarma",
    plan: "Individual Plan",
    location: "Guwahati",
    timeAgo: "1m ago",
  },
];

export function IncomingRequests() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Incoming Requests</CardTitle>
      </CardHeader>

      <div className="space-y-3">
        {requests.map((req) => (
          <div key={req.id} className="rounded-lg border border-zinc-800 p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <Badge variant={req.severity}>{req.severity}</Badge>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-zinc-400" />
                  <span className="text-sm font-medium text-zinc-200">{req.type}</span>
                </div>
              </div>
              <span className="text-xs text-zinc-500">{req.timeAgo}</span>
            </div>

            <div>
              <p className="text-sm font-medium text-zinc-200">{req.name}</p>
              <p className="text-xs text-zinc-500">
                {req.plan} &middot; {req.location}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button className="py-2 rounded-lg bg-teal-500 hover:bg-teal-600 text-white text-sm font-medium transition-colors">
                Answer
              </button>
              <button className="py-2 rounded-lg border border-zinc-700 hover:bg-zinc-800 text-zinc-300 text-sm font-medium transition-colors">
                Assign
              </button>
              <button className="py-2 rounded-lg border border-zinc-700 hover:bg-zinc-800 text-zinc-300 text-sm font-medium transition-colors">
                Decline
              </button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
