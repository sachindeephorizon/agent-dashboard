import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCard, type AlertData } from "./AlertCard";

const alerts: AlertData[] = [
  {
    id: "1",
    severity: "critical",
    title: "Emergency Button",
    name: "Anjali Deka",
    location: "Zoo Road, Guwahati",
    details: "Video call failed",
    timeAgo: "2m ago",
    statusTags: ["Video failed", "Audio ringing..."],
  },
  {
    id: "2",
    severity: "high",
    title: "Missed Check-in",
    name: "Priya Sharma",
    location: "Paltan Bazar",
    details: "Track Me · 4h session",
    timeAgo: "8m ago",
    aiStatus: "AI call: No answer",
  },
  {
    id: "3",
    severity: "medium",
    title: "Scheduled Check-in",
    name: "Meenakshi Roy",
    location: "Dispur",
    details: "Daily 9PM check-in",
    timeAgo: "12m ago",
    aiStatus: "AI call: Verified ✓",
    autoClosed: true,
  },
];

export function AlertQueue() {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle>My Alert Queue</CardTitle>
        <span className="text-xs text-zinc-400 font-medium">
          {alerts.length} active
        </span>
      </CardHeader>

      <div className="flex flex-col gap-3 overflow-y-auto flex-1 pr-1">
        {alerts.map((alert) => (
          <AlertCard key={alert.id} alert={alert} />
        ))}
      </div>

      <p className="text-center text-xs text-zinc-600 mt-3">— Queue empty —</p>
    </Card>
  );
}
