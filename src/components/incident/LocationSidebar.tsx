import { SectionCard } from "@/components/ui/SectionCard";
import { MapPin } from "lucide-react";

interface LocationPoint {
  time: string;
  place: string;
  isLast?: boolean;
}

interface LocationData {
  placeName: string;
  coordinates: string;
  lastUpdate: string;
  trail: LocationPoint[];
}

interface LocationSidebarProps {
  data: LocationData;
}

export function LocationSidebar({ data }: LocationSidebarProps) {
  return (
    <div className="space-y-4">
      {/* Map placeholder */}
      <SectionCard title="Last Known Location">
        <div className="relative rounded-lg bg-zinc-800 h-48 flex items-center justify-center mb-3 overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-emerald-900 to-zinc-900" />
          <div className="relative flex flex-col items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500 shadow-lg shadow-red-500/30">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs font-medium text-zinc-300 bg-zinc-800/80 px-2 py-0.5 rounded">
              {data.placeName.split(",")[0]}
            </span>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-zinc-300">{data.placeName}</p>
          <p className="text-[11px] text-zinc-500">{data.coordinates}</p>
          <p className="text-[11px] text-zinc-500">{data.lastUpdate}</p>
        </div>
      </SectionCard>

      {/* Location Trail */}
      <SectionCard title="Location Trail">
        <div className="space-y-0">
          {data.trail.map((point, idx) => (
            <div key={idx} className="flex items-start gap-3 relative">
              {/* Vertical line */}
              {idx < data.trail.length - 1 && (
                <div className="absolute left-[5px] top-3 w-px h-full bg-zinc-700" />
              )}
              {/* Dot */}
              <div
                className={`mt-1.5 h-[10px] w-[10px] shrink-0 rounded-full ${
                  point.isLast ? "bg-red-500" : "bg-emerald-500"
                }`}
              />
              <div className="pb-4">
                <span className="text-[11px] text-zinc-500 mr-2">{point.time}</span>
                <span className={`text-sm ${point.isLast ? "text-red-400 font-medium" : "text-zinc-300"}`}>
                  {point.place}
                  {point.isLast && " — last"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
