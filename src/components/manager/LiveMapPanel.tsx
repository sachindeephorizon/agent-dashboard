import { MapPin } from "lucide-react";

export function LiveMapPanel() {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-3">
        Live Map — Guwahati
      </p>
      <div className="relative rounded-lg bg-zinc-800 h-44 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-blue-900 to-zinc-900" />

        {/* Mock markers */}
        <div className="absolute top-8 left-1/3 flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/40" />
        </div>
        <div className="absolute top-12 right-1/4 flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/40" />
        </div>
        <div className="absolute bottom-12 right-1/3 flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-amber-500 shadow-lg shadow-amber-500/40" />
        </div>

        <div className="relative flex flex-col items-center gap-1">
          <MapPin className="w-5 h-5 text-zinc-500" />
          <span className="text-[10px] text-zinc-500 bg-zinc-800/80 px-2 py-0.5 rounded">
            3 incidents · 1 protection
          </span>
        </div>
      </div>
    </div>
  );
}
