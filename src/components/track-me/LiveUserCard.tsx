"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { reverseGeocode } from "@/lib/geocode";
import type { LiveUser } from "@/hooks/useLocationSocket";

const LiveLocationMap = dynamic(
  () => import("./LiveLocationMap").then((mod) => mod.LiveLocationMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[300px] rounded-lg bg-zinc-800 animate-pulse" />
    ),
  }
);

interface LiveUserCardProps {
  userId: string;
  user: LiveUser;
}

export function LiveUserCard({ userId, user }: LiveUserCardProps) {
  const [showMap, setShowMap] = useState(false);
  const [location, setLocation] = useState("\u2014");
  const { data, trail } = user;
  const initials = userId.slice(0, 2).toUpperCase();

  // Geocode current position
  useEffect(() => {
    if (data.lat && data.lng) {
      reverseGeocode(data.lat, data.lng).then(setLocation);
    }
  }, [Math.round(data.lat * 1000), Math.round(data.lng * 1000)]);

  const startTime = user.startedAt
    ? new Date(user.startedAt).toLocaleTimeString()
    : "\u2014";

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center text-sm font-bold">
            {initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-100">{userId}</p>
            <p className="text-[11px] text-zinc-500">{location}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-block rounded-md px-3 py-1 text-xs font-semibold bg-emerald-500/15 text-emerald-400">
            Tracking
          </span>
          <button
            onClick={() => setShowMap(!showMap)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-xs font-medium cursor-pointer",
              showMap
                ? "bg-blue-500/20 text-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.3)]"
                : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-blue-400"
            )}
          >
            <MapPin className="w-3.5 h-3.5" />
            {showMap ? "Hide Map" : "Show Map"}
          </button>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_6px_rgba(34,197,94,0.5)]" />
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 gap-4 px-5 py-3 bg-zinc-950/50">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-zinc-600" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-zinc-600">
              Start Time
            </p>
            <p className="text-xs font-mono text-zinc-400">{startTime}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-zinc-600" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-zinc-600">
              Current Location
            </p>
            <p className="text-xs text-zinc-400">{location}</p>
          </div>
        </div>
      </div>

      {/* Expandable Map */}
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          showMap ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-zinc-800/50">
            {showMap && (
              <LiveLocationMap
                latitude={data.lat}
                longitude={data.lng}
                label={userId}
                height="300px"
                zoom={16}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
