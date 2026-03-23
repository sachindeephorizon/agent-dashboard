"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logoImg from "@/assets/LOGOnew.png";
import { cn } from "@/lib/utils";
import {
  LayoutGrid,
  MapPin,
  CalendarDays,
  MessageSquare,
  Users,
  Settings,
  NotebookPenIcon,
  LogOut,
} from "lucide-react";
import { logoutRequest } from "@/api/auth";
import { useRouter } from "next/navigation";

interface SidebarItem {
  icon: React.ElementType;
  label: string;
  badge?: number;
  href?: string;
}

const navItems: SidebarItem[] = [
  { icon: LayoutGrid, label: "Home", badge: 3, href: "/dashboard" },
  { icon: MapPin, label: "Track Me", badge: 5, href: "/dashboard/track-me" },
  { icon: CalendarDays, label: "Bookings", badge: 2, href: "/dashboard/bookings" },
  { icon: MessageSquare, label: "Chats" },
  { icon: NotebookPenIcon, label: "Notes" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logoutRequest();
    } catch {
      // proceed even if the request fails
    }
    router.push("/");
  };

  return (
    <aside className="group flex flex-col w-16 hover:w-48 bg-zinc-950 border-r border-zinc-800 py-4 gap-1 transition-all duration-300 overflow-hidden shrink-0">
      {/* Logo */}
      <Link href="/dashboard" className="flex items-center gap-3 px-3 mb-4">
        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
          <Image src={logoImg} alt="Deep Horizon" width={40} height={40} className="object-cover" />
        </div>
        <span className="text-sm font-bold text-zinc-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Deep Horizon
        </span>
      </Link>

      {/* Nav Items */}
      <nav className="flex flex-col gap-1 flex-1 px-3">
        {navItems.map((item) => (
          <SidebarButton
            key={item.label}
            item={item}
            active={
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : !!item.href && pathname.startsWith(item.href)
            }
          />
        ))}
      </nav>

      {/* Bottom icons */}
      <div className="flex flex-col gap-1 px-3">
        <SidebarButton item={{ icon: Users, label: "Contacts" }} />
        <SidebarButton item={{ icon: Settings, label: "Settings" }} />
        <button
          onClick={handleLogout}
          title="Logout"
          className="relative flex items-center gap-3 h-10 rounded-lg px-2.5 transition-colors whitespace-nowrap text-zinc-500 hover:text-red-400 hover:bg-red-500/10"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
}

function SidebarButton({ item, active = false }: { item: SidebarItem; active?: boolean }) {
  const classes = cn(
    "relative flex items-center gap-3 h-10 rounded-lg px-2.5 transition-colors whitespace-nowrap",
    active
      ? "bg-zinc-800 text-white"
      : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
  );

  const content = (
    <>
      <div className="relative shrink-0 w-5 h-5">
        <item.icon className="w-5 h-5" />
        {item.badge && item.badge > 0 && (
          <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
            {item.badge}
          </span>
        )}
      </div>
      <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {item.label}
      </span>
    </>
  );

  if (item.href) {
    return (
      <Link href={item.href} prefetch={true} title={item.label} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button title={item.label} className={classes}>
      {content}
    </button>
  );
}
