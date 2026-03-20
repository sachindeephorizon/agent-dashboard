import { PagePlaceholder } from "@/components/dashboard/PagePlaceholder";
import { MapPin } from "lucide-react";

export default function TrackMeSessionsPage() {
  return (
    <PagePlaceholder
      icon={MapPin}
      title="Track Me Sessions"
      description="Monitor all active Track Me sessions with real-time location updates and check-in intervals."
    />
  );
}
