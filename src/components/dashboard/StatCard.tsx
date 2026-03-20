import { cn } from "@/lib/utils";

interface StatItemProps {
  label: string;
  value: string | number;
  color?: string;
}

export function StatItem({ label, value, color }: StatItemProps) {
  return (
    <div className="flex flex-col">
      <span className={cn("text-2xl font-bold", color || "text-zinc-100")}>
        {value}
      </span>
      <span className="text-[11px] text-zinc-500 uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

interface StatRowProps {
  label: string;
  value: string | number;
  color?: string;
  prefix?: string;
}

export function StatRow({ label, value, color, prefix }: StatRowProps) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-xs text-zinc-400">
        {prefix && <span className={color}>{prefix} </span>}
        {label}
      </span>
      <span className={cn("text-sm font-semibold", color || "text-zinc-200")}>
        {value}
      </span>
    </div>
  );
}
