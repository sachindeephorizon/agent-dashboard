"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Clock, Route } from "lucide-react";
import { fetchSessionLogs } from "@/api/tracking";
import { reverseGeocode } from "@/lib/geocode";
import type { TrailPoint } from "./SessionTrailMap";

const SessionTrailMap = dynamic(
  () =>
    import("./SessionTrailMap").then((mod) => mod.SessionTrailMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[280px] rounded-lg bg-zinc-800 animate-pulse" />
    ),
  }
);

function haversine(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(m: number): string {
  return m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(2)} km`;
}

interface SessionDetailsProps {
  sessionId: number;
  startLocation?: string | null;
  endLocation?: string | null;
}

interface Details {
  startTime: string;
  endTime: string;
  startLocation: string;
  endLocation: string;
  totalDistance: number;
  trail: TrailPoint[];
}

export function SessionDetails({
  sessionId,
  startLocation: parentStartLoc,
  endLocation: parentEndLoc,
}: SessionDetailsProps) {
  const [details, setDetails] = useState<Details | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetchSessionLogs(sessionId);
        const logs = res.data || [];
        if (cancelled) return;

        if (logs.length === 0) {
          setLoading(false);
          return;
        }

        let totalDistance = 0;
        const trail: TrailPoint[] = [];
        for (let i = 0; i < logs.length; i++) {
          trail.push({ lat: logs[i].lat, lng: logs[i].lng, time: logs[i].recorded_at });
          if (i > 0) {
            totalDistance += haversine(
              logs[i - 1].lat,
              logs[i - 1].lng,
              logs[i].lat,
              logs[i].lng
            );
          }
        }

        const first = logs[0];
        const last = logs[logs.length - 1];

        // Use parent locations if available, otherwise geocode
        let startLoc = parentStartLoc || null;
        let endLoc = parentEndLoc || null;
        if (!startLoc || !endLoc) {
          const [geoStart, geoEnd] = await Promise.all([
            startLoc ? Promise.resolve(startLoc) : reverseGeocode(first.lat, first.lng),
            endLoc ? Promise.resolve(endLoc) : reverseGeocode(last.lat, last.lng),
          ]);
          startLoc = geoStart;
          endLoc = geoEnd;
        }

        if (!cancelled) {
          setDetails({
            startTime: new Date(first.recorded_at).toLocaleString(),
            endTime: new Date(last.recorded_at).toLocaleString(),
            startLocation: startLoc,
            endLocation: endLoc,
            totalDistance,
            trail,
          });
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [sessionId, parentStartLoc, parentEndLoc]);

  if (loading) {
    return (
      <div className="px-5 py-3 text-xs text-zinc-500 animate-pulse">
        Loading details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-5 py-3 text-xs text-red-400">Failed to load</div>
    );
  }

  if (!details) {
    return (
      <div className="px-5 py-3 text-xs text-zinc-500">No location data</div>
    );
  }

  return (
    <div className="bg-zinc-950/50 border-t border-zinc-800/50">
      {/* Trail Map */}
      <div className="px-5 pt-3">
        <div className="rounded-lg overflow-hidden border border-zinc-800/50">
          <SessionTrailMap trail={details.trail} height="280px" />
        </div>
      </div>

      {/* Info */}
      <div className="px-5 py-3">
        <div className="grid grid-cols-2 gap-4 mb-3">
          {/* Start */}
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-zinc-600">
                Start Location
              </p>
              <p className="text-sm font-medium text-zinc-200">
                {details.startLocation}
              </p>
              <p className="text-[11px] text-zinc-500 flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3" />
                {details.startTime}
              </p>
            </div>
          </div>
          {/* End */}
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-zinc-600">
                End Location
              </p>
              <p className="text-sm font-medium text-zinc-200">
                {details.endLocation}
              </p>
              <p className="text-[11px] text-zinc-500 flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3" />
                {details.endTime}
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-6 pt-3 border-t border-zinc-800/50">
          <div className="flex items-center gap-1.5">
            <Route className="w-3.5 h-3.5 text-blue-500" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-zinc-600">
                Total Distance
              </p>
              <p className="text-sm font-mono font-bold text-blue-400">
                {formatDistance(details.totalDistance)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
