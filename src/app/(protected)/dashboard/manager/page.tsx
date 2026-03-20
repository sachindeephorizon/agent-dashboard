import { PageHeaderBar } from "@/components/ui/PageHeaderBar";
import { ManagerStatsBar, type ManagerStat } from "@/components/manager/ManagerStatsBar";
import { AgentBoard, type AgentData } from "@/components/manager/AgentBoard";
import { ActiveIncidentsList, type ActiveIncident } from "@/components/manager/ActiveIncidentsList";
import { LiveMapPanel } from "@/components/manager/LiveMapPanel";

const stats: ManagerStat[] = [
  { value: "3", label: "Active Incidents", color: "red" },
  { value: "6", label: "Agents Online", color: "green" },
  { value: "5", label: "Track Me Active", color: "blue" },
  { value: "1", label: "Protection Sessions", color: "purple" },
  { value: "78.5%", label: "AI Auto-Resolution", color: "emerald" },
  { value: "4m", label: "Avg Response Time", color: "amber" },
  { value: "2", label: "Escalated Today", color: "zinc" },
];

const agents: AgentData[] = [
  { name: "Ravi Kumar", status: "On video call", resolved: 5, active: 1, avgTime: "3m" },
  { name: "Puja Das", status: "Handling incident", resolved: 4, active: 1, avgTime: "5m" },
  { name: "Amit Bora", status: "Available", resolved: 3, active: 0, avgTime: "4m" },
  { name: "Neha Gogoi", status: "Available", resolved: 2, active: 0, avgTime: "6m" },
  { name: "Dipak Saikia", status: "Available", resolved: 1, active: 0, avgTime: "4m" },
  { name: "Sana Choudhury", status: "On break", resolved: 2, active: 0, avgTime: "5m" },
];

const incidents: ActiveIncident[] = [
  {
    severity: "critical",
    type: "Emergency Button",
    name: "Anjali Deka",
    location: "Zoo Road, GHY",
    assignedTo: "Ravi K.",
    timeAgo: "2m",
  },
  {
    severity: "high",
    type: "Missed Check-in",
    name: "Priya Sharma",
    location: "Paltan Bazar",
    assignedTo: "Ravi K.",
    timeAgo: "8m",
    aiNote: "No answer",
  },
  {
    severity: "medium",
    type: "Missed Check-in",
    name: "Rohan Kalita",
    location: "Noonmati",
    assignedTo: "Puja D.",
    timeAgo: "15m",
    aiNote: "Not verified",
  },
];

export default function ManagerViewPage() {
  return (
    <div className="p-6">
      <PageHeaderBar
        title="Manager Command Centre"
        subtitle="Shift 2 · 14:00–22:00"
        agentInitials="SM"
      />

      <ManagerStatsBar stats={stats} />

      <div className="flex gap-6">
        {/* Left: Agent Board */}
        <div className="flex-1 min-w-0">
          <AgentBoard shift="Shift 2" agents={agents} />
        </div>

        {/* Right: Active Incidents + Live Map */}
        <div className="w-72 shrink-0 space-y-5 hidden lg:block">
          <ActiveIncidentsList incidents={incidents} />
          <LiveMapPanel />
        </div>
      </div>
    </div>
  );
}
