"use client";

import { useRouter } from "next/navigation";
import { Navigation, Camera, PhoneOff } from "lucide-react";

interface VideoCallControlsProps {
  userName: string;
  location: string;
}

export function VideoCallControls({ userName, location }: VideoCallControlsProps) {
  const router = useRouter();

  return (
    <div className="flex items-center justify-between px-5 py-3 border-t border-zinc-800 bg-zinc-950/80">
      {/* User + Location */}
      <div className="text-xs text-zinc-400 bg-zinc-800 px-3 py-1.5 rounded-md">
        {userName} &middot; {location}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors">
          <Navigation className="w-4 h-4" />
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors">
          <Camera className="w-4 h-4" />
        </button>
        <button
          onClick={() => router.push("/dashboard")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 hover:bg-red-700 text-white transition-colors"
        >
          <PhoneOff className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
