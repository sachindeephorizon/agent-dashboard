import { PageHeaderBar } from "@/components/ui/PageHeaderBar";
import { BookingCard, type BookingData } from "@/components/bookings/BookingCard";
import { ActiveSessionCard, type ActiveSession } from "@/components/bookings/ActiveSessionCard";

const pendingBookings: BookingData[] = [
  {
    name: "Vikram Mehta",
    plan: "Individual Plan",
    phone: "+91-96XXXXXXXX",
    receivedAgo: "25 min ago",
    dateTime: "Tomorrow, 20:00",
    city: "Guwahati",
    guardsNeeded: 2,
    duration: "~5 hours",
    context:
      "Corporate event at Hotel Radisson. I'm the keynote speaker. Need professional attire, discreet.",
  },
  {
    name: "Nandita Baruah",
    plan: "Family Plan",
    phone: "+91-94XXXXXXXX",
    receivedAgo: "1h ago",
    dateTime: "15 Apr, 18:00",
    city: "Guwahati",
    guardsNeeded: 1,
    duration: "3 hours",
    context:
      "Late evening family wedding. Will be carrying jewellery. Need discreet, professional protection.",
  },
];

const activeSessions: ActiveSession[] = [
  {
    clientName: "Arjun Gogoi",
    guardName: "Ranjit Singh",
    guardId: "GHY-BG-004",
    currentLocation: "Hotel Radisson, GHY",
    sessionEnds: "Tonight, 23:00",
    guardStatus: "Active",
    lastGpsPing: "14:28 (2m ago)",
    elapsed: "01:22:14",
  },
];

export default function BookingsQueuePage() {
  return (
    <div className="p-6">
      <PageHeaderBar
        title="Bodyguard Bookings"
        subtitle={`${pendingBookings.length} pending · 1 confirmed · ${activeSessions.length} active session`}
      />

      {/* Pending Section */}
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-3">
          Pending — Agent Call Required
        </p>
        <div className="space-y-4">
          {pendingBookings.map((booking, idx) => (
            <BookingCard key={idx} booking={booking} />
          ))}
        </div>
      </div>

      {/* Active Protection Session */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-3">
          Active Protection Session — Live Tracking
        </p>
        <div className="space-y-4">
          {activeSessions.map((session, idx) => (
            <ActiveSessionCard key={idx} session={session} />
          ))}
        </div>
      </div>
    </div>
  );
}
