"use client";

import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { MapPin, Video, Phone, Info, Bot } from "lucide-react";

export type AlertSeverity = "critical" | "high" | "medium" | "low";

export interface AlertData {
  id: string;
  severity: AlertSeverity;
  title: string;
  name: string;
  location: string;
  details: string;
  timeAgo: string;
  aiStatus?: string;
  statusTags?: string[];
  autoClosed?: boolean;
}

const severityBorder: Record<AlertSeverity, string> = {
  critical: "border-l-red-500",
  high: "border-l-orange-500",
  medium: "border-l-yellow-500",
  low: "border-l-blue-500",
};

export function AlertCard({ alert }: { alert: AlertData }) {
  const router = useRouter();

  return (
    <div
      className={cn(
        "rounded-lg bg-zinc-900 border border-zinc-800 border-l-4 p-3 space-y-2",
        severityBorder[alert.severity]
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <Badge variant={alert.severity}>{alert.severity}</Badge>
          <span className="text-sm font-medium text-zinc-200">{alert.title}</span>
        </div>
        <span className="text-xs text-zinc-500 whitespace-nowrap">{alert.timeAgo}</span>
      </div>

      {/* Name */}
      <p className="text-sm text-zinc-300 font-medium">{alert.name}</p>

      {/* Location + Details */}
      <div className="flex items-center gap-1.5 text-xs text-zinc-500">
        <MapPin className="w-3 h-3 shrink-0" />
        <span>{alert.location}</span>
        <span>&middot;</span>
        <span>{alert.details}</span>
      </div>

      {/* AI Status */}
      {alert.aiStatus && (
        <div className="flex items-center gap-1.5 text-xs text-zinc-400">
          <Bot className="w-3 h-3" />
          <span>{alert.aiStatus}</span>
        </div>
      )}

      {/* Status Tags */}
      {alert.statusTags && alert.statusTags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {alert.statusTags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "text-[10px] px-2 py-0.5 rounded-full font-medium",
                tag.toLowerCase().includes("failed")
                  ? "bg-red-500/15 text-red-400"
                  : tag.toLowerCase().includes("ringing")
                  ? "bg-amber-500/15 text-amber-400"
                  : tag.toLowerCase().includes("verified")
                  ? "bg-emerald-500/15 text-emerald-400"
                  : "bg-zinc-700 text-zinc-300"
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Auto-closed */}
      {alert.autoClosed && (
        <span className="inline-block text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-medium">
          Auto-closed
        </span>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2 pt-1">
        <button
          onClick={() => router.push("/dashboard/video-call")}
          className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors"
        >
          <Video className="w-3 h-3" /> Video
        </button>
        <button className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors">
          <Phone className="w-3 h-3" /> Audio
        </button>
        {alert.severity !== "medium" && (
          <button className="flex items-center gap-1 px-3 py-1.5 rounded-md border border-zinc-700 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors">
            <Info className="w-3 h-3" /> Details
          </button>
        )}
      </div>
    </div>
  );
}
