import { cn } from "@/lib/utils";
import { type VariantProps, cva } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide",
  {
    variants: {
      variant: {
        critical: "bg-red-600 text-white",
        high: "bg-orange-500 text-white",
        medium: "bg-yellow-500 text-white",
        low: "bg-blue-500 text-white",
        success: "bg-emerald-500 text-white",
        warning: "bg-amber-500 text-white",
        live: "bg-red-500 text-white animate-pulse",
        muted: "bg-zinc-700 text-zinc-300",
        missed: "bg-red-500/20 text-red-400",
        due: "bg-amber-500/20 text-amber-400",
      },
    },
    defaultVariants: {
      variant: "muted",
    },
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
