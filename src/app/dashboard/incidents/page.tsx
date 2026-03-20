import { IncidentHeader } from "@/components/incident/IncidentHeader";
import { UserProfileCard } from "@/components/incident/UserProfileCard";
import { IncidentDetailsCard } from "@/components/incident/IncidentDetailsCard";
import { AIVerificationCard } from "@/components/incident/AIVerificationCard";
import { AgentActions } from "@/components/incident/AgentActions";
import { CaseTimeline } from "@/components/incident/CaseTimeline";
import { LocationSidebar } from "@/components/incident/LocationSidebar";

const mockUser = {
  initials: "PS",
  name: "Priya Sharma",
  phone: "+91-98XXXXXXXX",
  email: "priya@email.com",
  plan: "Individual Plan",
  memberSince: "Jan 2025",
  location: "Guwahati",
  emergencyContact: { name: "Ramesh S.", relation: "Father" },
  contactNumber: "+91-94XXXXXXXX",
  pastIncidents: { total: 3, escalated: 1 },
  lastActive: "Today, 14:22",
};

const mockDetails = {
  title: "Track Me on the Go",
  sessionDuration: "4 hours (started 12:15)",
  checkInInterval: "Every 30 minutes",
  missedAt: "14:15 (8 min ago)",
  sessionRemaining: "1h 47m",
  checkIns: [
    { time: "12:45", status: "ok" as const },
    { time: "13:15", status: "ok" as const },
    { time: "13:45", status: "ok" as const },
    { time: "14:15", status: "missed" as const },
  ],
};

const mockAIVerification = {
  callTriggered: "14:16 (automatic)",
  outcome: "No answer — 3 rings",
  verified: false,
  message:
    "AI verification unsuccessful. Bridging to agent for manual follow-up. Agent must attempt contact before escalating to emergency services.",
};

const mockLocation = {
  placeName: "Paltan Bazar, Guwahati",
  coordinates: "26.1878°N, 91.7471°E",
  lastUpdate: "Last update: 14:22 (6m ago)",
  trail: [
    { time: "12:45", place: "Laiganesh" },
    { time: "13:15", place: "Ulubari" },
    { time: "13:45", place: "Pan Bazar" },
    { time: "14:22", place: "Paltan Bazar", isLast: true },
  ],
};

const mockTimeline = [
  {
    time: "14:17",
    title: "Alert created — Missed check-in",
    type: "error" as const,
  },
  {
    time: "14:16",
    title: "AI voice verification triggered (auto)",
    description: "Called +91-98XXXXXXXX · No answer after 3 rings · Outcome: Not verified",
    type: "ai" as const,
  },
  {
    time: "14:17",
    title: "Auto-assigned to Agent: Ravi Kumar",
    type: "agent" as const,
  },
];

export default function IncidentViewPage() {
  return (
    <div className="p-6">
      <IncidentHeader
        incidentId="INC-2847"
        type="Missed Check-in"
        openedAgo="8 minutes ago"
        assignedTo="Ravi K."
        status="In Progress"
      />

      <div className="flex gap-6">
        {/* Main content */}
        <div className="flex-1 min-w-0 space-y-4">
          <UserProfileCard user={mockUser} />
          <IncidentDetailsCard details={mockDetails} />
          <AIVerificationCard data={mockAIVerification} />
          <AgentActions />
          <CaseTimeline entries={mockTimeline} />
        </div>

        {/* Right sidebar */}
        <div className="w-72 shrink-0 hidden lg:block">
          <LocationSidebar data={mockLocation} />
        </div>
      </div>
    </div>
  );
}
