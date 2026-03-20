import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { StatRow } from "./StatCard";

export function ScheduleCheckins() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Schedule Check-ins Today</CardTitle>
      </CardHeader>

      <div className="space-y-1">
        <StatRow label="Total scheduled" value={41} />
        <StatRow label="Completed" value={38} color="text-emerald-400" prefix="✓" />
        <StatRow label="Upcoming (2h)" value={7} color="text-amber-400" />
      </div>
    </Card>
  );
}
