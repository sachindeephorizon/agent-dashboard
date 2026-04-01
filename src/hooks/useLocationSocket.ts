"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import {
  fetchAllActiveUsers,
  fetchUserTrail,
  type ActiveUser,
} from "@/api/tracking";

const TRACKING_URL =
  process.env.NEXT_PUBLIC_TRACKING_API_URL ?? "http://localhost:9001";

const POLL_INTERVAL = 5_000; // 5s poll

export interface LiveUser {
  data: ActiveUser;
  trail: [number, number][];
  trailTimes: string[];
  startedAt: string;
}

export function useLocationSocket() {
  const [connected, setConnected] = useState(false);
  const [liveUsers, setLiveUsers] = useState<Record<string, LiveUser>>({});
  const [historyKey, setHistoryKey] = useState(0);
  const socketRef = useRef<Socket | null>(null);

  // Sync: replace frontend state with what the API says is active
  const syncActiveUsers = useCallback(async () => {
    try {
      const users = await fetchAllActiveUsers();
      const activeIds = new Set(users.map((u) => u.userId));

      setLiveUsers((prev) => {
        const next: Record<string, LiveUser> = {};

        // Build fresh state from API response only
        for (const u of users) {
          const existing = prev[u.userId];
          next[u.userId] = {
            data: u,
            trail: existing
              ? [...existing.trail, [u.lat, u.lng]]
              : [[u.lat, u.lng]],
            trailTimes: existing
              ? [...existing.trailTimes, u.timestamp]
              : [u.timestamp],
            startedAt: existing?.startedAt ?? u.timestamp,
          };
        }

        // If any previously-shown users are gone, refresh history
        const prevIds = Object.keys(prev);
        if (prevIds.some((id) => !activeIds.has(id))) {
          setHistoryKey((k) => k + 1);
        }

        return next;
      });

      // Fetch trails for brand-new users (not blocking the sync)
      setLiveUsers((prev) => {
        const newUserIds = Object.keys(prev).filter(
          (id) => prev[id].trail.length <= 1
        );
        if (newUserIds.length > 0) {
          Promise.all(
            newUserIds.map((id) => fetchUserTrail(id).catch(() => null))
          ).then((results) => {
            setLiveUsers((current) => {
              const updated = { ...current };
              newUserIds.forEach((id, i) => {
                const trailData = results[i];
                if (
                  trailData?.trail &&
                  trailData.trail.length > 0 &&
                  updated[id] &&
                  updated[id].trail.length <= 1
                ) {
                  updated[id] = {
                    ...updated[id],
                    trail: trailData.trail.map(
                      (t) => [t.lat, t.lng] as [number, number]
                    ),
                    trailTimes: trailData.trail.map((t) => t.timestamp),
                  };
                }
              });
              return updated;
            });
          });
        }
        return prev;
      });
    } catch (err) {
      console.error("Failed to sync active users:", err);
    }
  }, []);

  useEffect(() => {
    syncActiveUsers();

    const pollTimer = setInterval(syncActiveUsers, POLL_INTERVAL);

    const socket = io(TRACKING_URL, {
      transports: ["websocket", "polling"],
    });
    socketRef.current = socket;

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    socket.on(
      "locationUpdate",
      (data: ActiveUser & { stopped?: boolean }) => {
        if (data.stopped) {
          setLiveUsers((prev) => {
            if (!prev[data.userId]) return prev;
            const next = { ...prev };
            delete next[data.userId];
            return next;
          });
          setHistoryKey((k) => k + 1);
          return;
        }

        setLiveUsers((prev) => {
          const existing = prev[data.userId];
          const trail: [number, number][] = existing
            ? [...existing.trail, [data.lat, data.lng]]
            : [[data.lat, data.lng]];
          const trailTimes: string[] = existing
            ? [...existing.trailTimes, data.timestamp]
            : [data.timestamp];
          if (trail.length > 500) { trail.shift(); trailTimes.shift(); }
          return {
            ...prev,
            [data.userId]: {
              data,
              trail,
              trailTimes,
              startedAt: existing?.startedAt ?? data.timestamp,
            },
          };
        });
      }
    );

    return () => {
      clearInterval(pollTimer);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [syncActiveUsers]);

  return { connected, liveUsers, historyKey };
}
