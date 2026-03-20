import { PagePlaceholder } from "@/components/dashboard/PagePlaceholder";
import { CalendarCheck } from "lucide-react";

export default function BookingsQueuePage() {
  return (
    <PagePlaceholder
      icon={CalendarCheck}
      title="Bookings Queue"
      description="Manage upcoming and pending service bookings from subscribers."
    />
  );
}
