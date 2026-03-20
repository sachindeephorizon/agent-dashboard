import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface PageHeaderBarProps {
  title: string;
  subtitle?: string;
  location?: string;
  agentInitials?: string;
  agentStatus?: "Available" | "Busy" | "Away";
  actions?: ReactNode;
  className?: string;
}

const statusStyles = {
  Available: { dot: "bg-emerald-400", text: "text-emerald-400", bg: "bg-emerald-600/20" },
  Busy: { dot: "bg-red-400", text: "text-red-400", bg: "bg-red-600/20" },
  Away: { dot: "bg-amber-400", text: "text-amber-400", bg: "bg-amber-600/20" },
};

export function PageHeaderBar({
  title,
  subtitle,
  location = "Guwahati",
  agentInitials = "RK",
  agentStatus = "Available",
  actions,
  className,
}: PageHeaderBarProps) {
  const status = statusStyles[agentStatus];

  return (
    <div className={cn("flex items-start justify-between mb-5", className)}>
      <div>
        <h1 className="text-lg font-bold text-zinc-100">{title}</h1>
        {subtitle && (
          <p className="text-xs text-zinc-500 mt-0.5">{subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        {actions}
        <div className="relative">
          <select className="appearance-none rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 pr-8 text-sm text-zinc-300 focus:outline-none focus:border-zinc-500 cursor-pointer"
            defaultValue={location}
          >
            <option value="Guwahati">Guwahati</option>
            <option value="Delhi NCR">Delhi NCR</option>
            <option value="All Cities">All Cities</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
        </div>
        <div className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium", status.bg, status.text)}>
          <span className={cn("w-2 h-2 rounded-full", status.dot)} />
          {agentStatus}
        </div>
        <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-xs font-semibold text-zinc-200">
          {agentInitials}
        </div>
      </div>
    </div>
  );
}
