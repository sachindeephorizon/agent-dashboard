import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface InfoItemProps {
  label: string;
  value: ReactNode;
  className?: string;
  valueClassName?: string;
}

export function InfoItem({ label, value, className, valueClassName }: InfoItemProps) {
  return (
    <div className={cn("space-y-1", className)}>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </p>
      <p className={cn("text-sm text-zinc-200", valueClassName)}>{value}</p>
    </div>
  );
}
