import { SectionCard } from "@/components/ui/SectionCard";
import { InfoItem } from "@/components/ui/InfoItem";
import { Badge } from "@/components/ui/badge";
import { Phone } from "lucide-react";

export interface BookingData {
  name: string;
  plan: string;
  phone: string;
  receivedAgo: string;
  dateTime: string;
  city: string;
  guardsNeeded: number;
  duration: string;
  context: string;
}

interface BookingCardProps {
  booking: BookingData;
}

export function BookingCard({ booking }: BookingCardProps) {
  return (
    <SectionCard className="relative">
      {/* Top badge row */}
      <div className="flex items-center gap-2 mb-3">
        <Badge variant="success" className="text-[10px]">New Booking</Badge>
        <span className="text-xs text-zinc-500">Received {booking.receivedAgo}</span>
      </div>

      <div className="flex items-start justify-between gap-4">
        {/* Left: user info + details */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-zinc-100">{booking.name}</h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            {booking.plan} &middot; {booking.phone}
          </p>

          <div className="grid grid-cols-2 gap-y-3 gap-x-8 mt-4">
            <InfoItem label="Date & Time" value={booking.dateTime} />
            <InfoItem label="City" value={booking.city} />
            <InfoItem label="Guards Needed" value={String(booking.guardsNeeded)} />
            <InfoItem label="Duration (Est.)" value={booking.duration} />
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1">
              User&apos;s Context
            </p>
            <p className="text-sm text-zinc-400 italic">&quot;{booking.context}&quot;</p>
          </div>
        </div>

        {/* Right: action buttons */}
        <div className="flex flex-col gap-2 shrink-0 w-36">
          <button className="flex items-center justify-center gap-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors">
            <Phone className="w-3.5 h-3.5" /> Call User
          </button>
          <button className="rounded-lg border border-zinc-600 hover:bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors">
            Assign Guard
          </button>
          <button className="rounded-lg border border-red-500/30 hover:bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 transition-colors">
            Decline
          </button>
        </div>
      </div>
    </SectionCard>
  );
}
