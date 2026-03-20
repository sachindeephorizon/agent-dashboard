import { MapPin } from "lucide-react";

interface LiveLocationPanelProps {
  placeName: string;
}

export function LiveLocationPanel({ placeName }: LiveLocationPanelProps) {
  return (
    <div className="space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Live Location</p>

      {/* Map placeholder */}
      <div className="relative rounded-lg bg-zinc-800 h-28 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-emerald-900 to-zinc-900" />
        <div className="relative flex flex-col items-center gap-1.5">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/30">
            <MapPin className="w-3 h-3 text-white" />
          </div>
          <span className="text-[10px] text-zinc-400 bg-zinc-800/80 px-1.5 py-0.5 rounded">
            {placeName}
          </span>
        </div>
      </div>

      <p className="text-[11px] text-zinc-500">
        Last updated: <span className="text-emerald-400 font-medium">Live</span>{" "}
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
      </p>
    </div>
  );
}
