import { PageHeaderBar } from "@/components/ui/PageHeaderBar";

interface TrackMeHeaderProps {
  activeCount: number;
}

export function TrackMeHeader({ activeCount }: TrackMeHeaderProps) {
  return (
    <PageHeaderBar
      title="Active Track Me Sessions"
      subtitle={`${activeCount} active sessions · All agents`}
    />
  );
}
