import { cn } from "@/lib/utils";
import { PageHeaderBar } from "@/components/ui/PageHeaderBar";

interface TrackMeHeaderProps {
  activeCount: number;
  connected: boolean;
}

export function TrackMeHeader({ activeCount, connected }: TrackMeHeaderProps) {
  return (
    <PageHeaderBar
      title="Live Dashboard"
      subtitle={`${activeCount} active session${activeCount !== 1 ? "s" : ""}`}
      actions={
        <div
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium",
            connected
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-zinc-700/40 text-zinc-500"
          )}
        >
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full",
              connected
                ? "bg-emerald-400 shadow-[0_0_4px_rgba(34,197,94,0.6)]"
                : "bg-red-500"
            )}
          />
          {connected ? "Connected" : "Disconnected"}
        </div>
      }
    />
  );
}
