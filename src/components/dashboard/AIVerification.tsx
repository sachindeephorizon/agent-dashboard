import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { StatRow } from "./StatCard";

export function AIVerification() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Auto-Verification</CardTitle>
        <span className="text-xs text-zinc-400">Today</span>
      </CardHeader>

      <div className="space-y-1">
        <StatRow label="Total AI calls triggered" value={28} />
        <StatRow label="Auto-resolved" value={22} color="text-emerald-400" prefix="✓" />
        <StatRow label="Escalated to agent" value={6} color="text-red-400" prefix="!" />
      </div>

      <div className="mt-4 text-center">
        <span className="text-3xl font-bold text-emerald-400">78.5%</span>
        <p className="text-[11px] text-zinc-500 mt-0.5">Auto-resolution rate</p>
      </div>
    </Card>
  );
}
