"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { AlertTriangle, ChevronDown } from "lucide-react";
import { useEscalation } from "@/context/EscalationContext";

const tabs = [
  { label: "Agent Home", href: "/dashboard" },
  { label: "Incident View", href: "/dashboard/incidents" },
  { label: "Video Call", href: "/dashboard/video-call" },
  { label: "Track Me Sessions", href: "/dashboard/track-me" },
  { label: "Bookings Queue", href: "/dashboard/bookings" },
  { label: "Manager View", href: "/dashboard/manager" },
];

export function TopNav() {
  const pathname = usePathname();
  const { openEscalation } = useEscalation();

  return (
    <nav className="flex items-center gap-1 border-b border-zinc-800 bg-zinc-950 px-4 h-11 overflow-x-auto">
      <button className="flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-200 px-3 py-1.5 rounded-md mr-2">
        Screens <ChevronDown className="w-3.5 h-3.5" />
      </button>

      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            prefetch={true}
            className={cn(
              "flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md whitespace-nowrap transition-colors",
              isActive
                ? "bg-zinc-800 text-white font-medium"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
            )}
          >
            {tab.label}
          </Link>
        );
      })}

      {/* Escalation Panel - opens modal */}
      <button
        onClick={() => openEscalation(null)}
        className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md whitespace-nowrap transition-colors text-red-400 hover:bg-red-500/10"
      >
        <AlertTriangle className="w-3.5 h-3.5" />
        Escalation Panel
      </button>
    </nav>
  );
}
