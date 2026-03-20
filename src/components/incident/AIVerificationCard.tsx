import { SectionCard } from "@/components/ui/SectionCard";
import { InfoItem } from "@/components/ui/InfoItem";
import { Badge } from "@/components/ui/badge";
import { Bot, AlertTriangle } from "lucide-react";

interface AIVerification {
  callTriggered: string;
  outcome: string;
  verified: boolean;
  message: string;
}

interface AIVerificationCardProps {
  data: AIVerification;
}

export function AIVerificationCard({ data }: AIVerificationCardProps) {
  return (
    <SectionCard
      title=""
      className="border-zinc-800"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-semibold text-zinc-100">
            AI Voice Verification — Outcome
          </h3>
        </div>
        <Badge variant={data.verified ? "success" : "critical"}>
          {data.verified ? "Verified" : "Not Verified"}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-4">
        <InfoItem label="Call Triggered" value={data.callTriggered} />
        <InfoItem
          label="Outcome"
          value={data.outcome}
          valueClassName="text-red-400"
        />
      </div>

      <div className="flex items-start gap-2 rounded-lg bg-amber-500/10 border border-amber-500/20 px-4 py-3">
        <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
        <p className="text-xs text-amber-300 leading-relaxed">{data.message}</p>
      </div>
    </SectionCard>
  );
}
