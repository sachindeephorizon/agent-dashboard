import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionCardProps {
  title?: string;
  titleRight?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function SectionCard({ title, titleRight, children, className }: SectionCardProps) {
  return (
    <div className={cn("rounded-xl border border-zinc-800 bg-zinc-900 p-5", className)}>
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-zinc-100">{title}</h3>
          {titleRight}
        </div>
      )}
      {children}
    </div>
  );
}
