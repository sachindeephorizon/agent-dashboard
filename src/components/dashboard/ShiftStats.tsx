import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { StatItem } from "./StatCard";

export function ShiftStats() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>This Shift</CardTitle>
      </CardHeader>

      <div className="grid grid-cols-2 gap-4">
        <StatItem label="Resolved" value={12} color="text-emerald-400" />
        <StatItem label="Active" value={3} color="text-blue-400" />
        <StatItem label="Escalated" value={2} color="text-amber-400" />
        <StatItem label="Avg Resp" value="4m" color="text-zinc-200" />
      </div>
    </Card>
  );
}
