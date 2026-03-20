import { cn } from "@/lib/utils";

export interface ManagerStat {
  value: string;
  label: string;
  color: "red" | "green" | "blue" | "purple" | "emerald" | "amber" | "zinc";
}

interface ManagerStatsBarProps {
  stats: ManagerStat[];
}

const colorStyles = {
  red: "border-l-red-500 text-red-400",
  green: "border-l-emerald-500 text-emerald-400",
  blue: "border-l-blue-500 text-blue-400",
  purple: "border-l-violet-500 text-violet-400",
  emerald: "border-l-emerald-500 text-emerald-400",
  amber: "border-l-amber-500 text-amber-400",
  zinc: "border-l-zinc-500 text-zinc-300",
};

export function ManagerStatsBar({ stats }: ManagerStatsBarProps) {
  return (
    <div className="grid grid-cols-7 gap-3 mb-6">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className={cn(
            "rounded-lg border border-zinc-800 bg-zinc-900 border-l-4 p-4",
            colorStyles[stat.color]
          )}
        >
          <p className="text-2xl font-bold">{stat.value}</p>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mt-1">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
