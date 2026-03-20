"use client";

import { useState, useEffect } from "react";
import { VideoOff } from "lucide-react";

interface VideoFeedProps {
  userName: string;
  startTime?: number;
}

export function VideoFeed({ userName, startTime }: VideoFeedProps) {
  const [elapsed, setElapsed] = useState(0);
  const start = startTime ?? Date.now();

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [start]);

  const hours = String(Math.floor(elapsed / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
  const seconds = String(elapsed % 60).padStart(2, "0");

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-950 relative">
      {/* Timer */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2">
        <span className="text-sm font-mono text-zinc-300 bg-zinc-900/80 px-3 py-1 rounded-md">
          {hours}:{minutes}:{seconds}
        </span>
      </div>

      {/* Video placeholder */}
      <div className="flex flex-col items-center gap-3 text-zinc-600">
        <VideoOff className="w-14 h-14" />
        <p className="text-sm text-zinc-500">
          Stream video feed — {userName}
        </p>
        <p className="text-xs text-zinc-600">
          Elapsed: {hours}:{minutes}:{seconds}
        </p>
      </div>
    </div>
  );
}
