"use client";

import Image from "next/image";
import logoImg from "@/assets/LOGOnew.png";
import { cn } from "@/lib/utils";
import {
  LayoutGrid,
  MapPin,
  CalendarDays,
  MessageSquare,
  Copy,
  Users,
  Settings,
} from "lucide-react";

interface SidebarItem {
  icon: React.ElementType;
  label: string;
  badge?: number;
  active?: boolean;
}

const navItems: SidebarItem[] = [
  { icon: LayoutGrid, label: "Dashboard", badge: 3, active: true },
  { icon: MapPin, label: "Location", badge: 5 },
  { icon: CalendarDays, label: "Schedule", badge: 2 },
  { icon: MessageSquare, label: "Messages" },
  { icon: Copy, label: "Reports" },
];

export function Sidebar() {
  return (
    <aside className="flex flex-col items-center w-16 bg-zinc-950 border-r border-zinc-800 py-4 gap-1">
      {/* Logo */}
      <div className="w-10 h-10 rounded-lg overflow-hidden mb-4">
        <Image src={logoImg} alt="Deep Horizon" width={40} height={40} className="object-cover" />
      </div>

      {/* Nav Items */}
      <nav className="flex flex-col items-center gap-1 flex-1">
        {navItems.map((item) => (
          <SidebarButton key={item.label} item={item} />
        ))}
      </nav>

      {/* Bottom icons */}
      <div className="flex flex-col items-center gap-1">
        <SidebarButton item={{ icon: Users, label: "Contacts" }} />
        <SidebarButton item={{ icon: Settings, label: "Settings" }} />
      </div>
    </aside>
  );
}

function SidebarButton({ item }: { item: SidebarItem }) {
  return (
    <button
      title={item.label}
      className={cn(
        "relative w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
        item.active
          ? "bg-zinc-800 text-white"
          : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
      )}
    >
      <item.icon className="w-5 h-5" />
      {item.badge && item.badge > 0 && (
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
          {item.badge}
        </span>
      )}
    </button>
  );
}
