"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocationSocket } from "@/hooks/useLocationSocket";
import { TrackMeHeader } from "@/components/track-me/TrackMeHeader";
import { LiveUserCard } from "@/components/track-me/LiveUserCard";
import { SessionHistory } from "@/components/track-me/SessionHistory";

const LiveOverviewMap = dynamic(
  () =>
    import("@/components/track-me/LiveOverviewMap").then(
      (mod) => mod.LiveOverviewMap
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-[400px] rounded-xl bg-zinc-800 animate-pulse border border-zinc-800" />
    ),
  }
);

export default function TrackMeSessionsPage() {
  const { connected, liveUsers, historyKey } = useLocationSocket();
  const [tab, setTab] = useState<"live" | "history">("live");
  const [liveSearch, setLiveSearch] = useState("");

  const liveEntries = Object.entries(liveUsers);
  const liveCount = liveEntries.length;

  const filteredLive = useMemo(() => {
    if (!liveSearch.trim()) return liveEntries;
    const q = liveSearch.toLowerCase().trim();
    return liveEntries.filter(([userId]) => userId.toLowerCase().includes(q));
  }, [liveEntries, liveSearch]);

  return (
    <div className="p-6">
      <TrackMeHeader activeCount={liveCount} connected={connected} />

      {/* Tabs */}
      <div className="flex gap-0 border-b border-zinc-800 mb-5">
        <button
          onClick={() => setTab("live")}
          className={cn(
            "px-5 py-2.5 text-sm font-semibold border-b-2 transition-all cursor-pointer",
            tab === "live"
              ? "text-zinc-100 border-emerald-500"
              : "text-zinc-500 border-transparent hover:text-zinc-400"
          )}
        >
          Live Tracking
          {liveCount > 0 && (
            <span className="ml-2 text-emerald-400">({liveCount})</span>
          )}
        </button>
        <button
          onClick={() => setTab("history")}
          className={cn(
            "px-5 py-2.5 text-sm font-semibold border-b-2 transition-all cursor-pointer",
            tab === "history"
              ? "text-zinc-100 border-emerald-500"
              : "text-zinc-500 border-transparent hover:text-zinc-400"
          )}
        >
          History
        </button>
      </div>

      {/* Content */}
      {tab === "live" && (
        <div className="space-y-4">
          {/* Search */}
          {liveCount > 0 && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
              <input
                type="text"
                value={liveSearch}
                onChange={(e) => setLiveSearch(e.target.value)}
                placeholder="Search by user ID..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-800 bg-zinc-900 text-sm text-zinc-300 placeholder:text-zinc-600 outline-none focus:border-zinc-600 transition-colors"
              />
              {liveSearch && (
                <button
                  onClick={() => setLiveSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-400 text-xs cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          )}

          {liveSearch.trim() && (
            <p className="text-[11px] text-zinc-500">
              {filteredLive.length} user{filteredLive.length !== 1 ? "s" : ""}{" "}
              matching &ldquo;{liveSearch.trim()}&rdquo;
            </p>
          )}

          {/* Overview map showing all active users */}
          {liveCount > 0 && <LiveOverviewMap users={liveUsers} height="400px" />}

          {liveCount === 0 ? (
            <div className="text-center py-16 text-zinc-600 text-sm">
              No users being tracked right now
            </div>
          ) : filteredLive.length === 0 ? (
            <div className="text-center py-16 text-zinc-600 text-sm">
              No users match &ldquo;{liveSearch.trim()}&rdquo;
            </div>
          ) : (
            filteredLive.map(([userId, user]) => (
              <LiveUserCard key={userId} userId={userId} user={user} />
            ))
          )}
        </div>
      )}

      {tab === "history" && <SessionHistory refreshKey={historyKey} />}
    </div>
  );
}
