import { SectionCard } from "@/components/ui/SectionCard";
import { InfoItem } from "@/components/ui/InfoItem";
import { Check, X } from "lucide-react";

interface CheckIn {
  time: string;
  status: "ok" | "missed";
}

interface IncidentDetails {
  title: string;
  sessionDuration: string;
  checkInInterval: string;
  missedAt: string;
  sessionRemaining: string;
  checkIns: CheckIn[];
}

interface IncidentDetailsCardProps {
  details: IncidentDetails;
}

export function IncidentDetailsCard({ details }: IncidentDetailsCardProps) {
  return (
    <SectionCard title={`Incident Details — ${details.title}`}>
      <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-5">
        <InfoItem label="Session Duration" value={details.sessionDuration} />
        <InfoItem label="Check-in Interval" value={details.checkInInterval} />
        <InfoItem
          label="Missed At"
          value={details.missedAt}
          valueClassName="text-red-400 font-medium"
        />
        <InfoItem label="Session Remaining" value={details.sessionRemaining} />
      </div>

      {/* Check-in History */}
      <div>
        <p className="text-xs font-semibold text-zinc-400 mb-3">
          Check-in History — This Session
        </p>
        <div className="flex items-center gap-3 flex-wrap">
          {details.checkIns.map((checkIn, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="text-xs text-zinc-400">{checkIn.time}</span>
              {checkIn.status === "ok" ? (
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20">
                  <Check className="h-3 w-3 text-emerald-400" />
                </div>
              ) : (
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500/20">
                  <X className="h-3 w-3 text-red-400" />
                </div>
              )}
              {checkIn.status === "missed" && (
                <span className="text-[11px] text-red-400">— missed</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
