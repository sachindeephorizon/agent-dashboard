import { VideoCallHeader } from "@/components/video-call/VideoCallHeader";
import { VideoFeed } from "@/components/video-call/VideoFeed";
import { VideoCallControls } from "@/components/video-call/VideoCallControls";
import { VideoCallUserPanel } from "@/components/video-call/VideoCallUserPanel";
import { LiveLocationPanel } from "@/components/video-call/LiveLocationPanel";
import { EscalatePanel } from "@/components/video-call/EscalatePanel";
import { LiveNotes } from "@/components/video-call/LiveNotes";

const mockUser = {
  initials: "AD",
  name: "Anjali Deka",
  plan: "Individual Plan",
  location: "Guwahati",
  tags: [
    { label: "Emergency Button", variant: "critical" as const },
    { label: "Video failed → connected", variant: "warning" as const },
  ],
  emergencyContact: { name: "Suresh D.", phone: "+91-97000000XX" },
  pastIncidents: 1,
};

export default function VideoCallPage() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <VideoCallHeader
        userName="Anjali Deka"
        alertType="Emergency Button"
        connectionStatus="Video call connected"
        agentName="Ravi Kumar"
      />

      {/* Body */}
      <div className="flex flex-1 min-h-0">
        {/* Video area */}
        <div className="flex flex-1 flex-col min-w-0">
          <VideoFeed userName="Anjali Deka" />
          <VideoCallControls userName="Anjali Deka" location="Zoo Road, Guwahati" />
        </div>

        {/* Right sidebar */}
        <aside className="w-64 shrink-0 border-l border-zinc-800 bg-zinc-900/50 overflow-y-auto p-4 space-y-5 hidden lg:block">
          <VideoCallUserPanel user={mockUser} />
          <LiveLocationPanel placeName="Zoo Road, Guwahati" />
          <EscalatePanel />
          <LiveNotes />
        </aside>
      </div>
    </div>
  );
}
