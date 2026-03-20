import { TrackMeHeader } from "@/components/track-me/TrackMeHeader";
import { TrackMeTable, type TrackMeSession } from "@/components/track-me/TrackMeTable";

const mockSessions: TrackMeSession[] = [
  {
    name: "Priya Sharma",
    plan: "Individual Plan",
    lastLocation: "Paltan Bazar, GHY",
    lastTime: "14:22",
    sessionDuration: "2h 15m in",
    endsAt: "16:15",
    nextCheckIn: "Overdue 8m",
    nextCheckInUrgency: "overdue",
    interval: "30 min",
    history: ["ok", "ok", "ok", "missed"],
    status: "Missed",
  },
  {
    name: "Divya Nath",
    plan: "Family Plan",
    lastLocation: "GS Road, GHY",
    lastTime: "14:00",
    sessionDuration: "1h 30m in",
    endsAt: "17:30",
    nextCheckIn: "Due in 4m",
    nextCheckInUrgency: "due-soon",
    interval: "30 min",
    history: ["ok", "ok"],
    status: "Due soon",
  },
  {
    name: "Ritu Bora",
    plan: "Individual Plan",
    lastLocation: "Fancy Bazar, GHY",
    lastTime: "14:12",
    sessionDuration: "0h 48m in",
    endsAt: "17:00",
    nextCheckIn: "In 18m",
    nextCheckInUrgency: "on-track",
    interval: "30 min",
    history: ["ok", "ok"],
    status: "On track",
  },
  {
    name: "Kabita Das",
    plan: "Family Plan",
    lastLocation: "Chandmari, GHY",
    lastTime: "14:04",
    sessionDuration: "3h 06m in",
    endsAt: "17:00",
    nextCheckIn: "In 26m",
    nextCheckInUrgency: "on-track",
    interval: "30 min",
    history: ["ok", "ok", "ok", "ok", "ok", "ok"],
    status: "On track",
  },
  {
    name: "Sneha Kalita",
    plan: "Individual Plan",
    lastLocation: "Beltola, GHY",
    lastTime: "14:00",
    sessionDuration: "0h 30m in",
    endsAt: "15:00",
    nextCheckIn: "In 30m",
    nextCheckInUrgency: "on-track",
    interval: "60 min",
    history: ["ok"],
    status: "On track",
  },
];

export default function TrackMeSessionsPage() {
  return (
    <div className="p-6">
      <TrackMeHeader activeCount={mockSessions.length} />
      <TrackMeTable sessions={mockSessions} />
    </div>
  );
}
