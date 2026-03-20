import { SectionCard } from "@/components/ui/SectionCard";
import { InfoItem } from "@/components/ui/InfoItem";
import { Badge } from "@/components/ui/badge";

interface UserProfile {
  initials: string;
  name: string;
  phone: string;
  email: string;
  plan: string;
  memberSince: string;
  location: string;
  emergencyContact: { name: string; relation: string };
  contactNumber: string;
  pastIncidents: { total: number; escalated: number };
  lastActive: string;
}

interface UserProfileCardProps {
  user: UserProfile;
}

export function UserProfileCard({ user }: UserProfileCardProps) {
  return (
    <SectionCard title="User Profile">
      {/* User info row */}
      <div className="flex items-center gap-4 mb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">
          {user.initials}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-base font-semibold text-zinc-100">{user.name}</h4>
          <p className="text-xs text-zinc-400">
            {user.phone} &middot; {user.email}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-1.5">
            <Badge variant="muted" className="text-[10px]">{user.plan}</Badge>
            <span className="text-xs text-zinc-500">Since {user.memberSince}</span>
            <span className="text-xs font-medium text-emerald-400">{user.location}</span>
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-2 gap-y-4 gap-x-8">
        <InfoItem
          label="Emergency Contact"
          value={`${user.emergencyContact.name} (${user.emergencyContact.relation})`}
        />
        <InfoItem label="Contact Number" value={user.contactNumber} />
        <InfoItem
          label="Past Incidents"
          value={`${user.pastIncidents.total} total (${user.pastIncidents.escalated} escalated)`}
        />
        <InfoItem label="Last Active" value={user.lastActive} />
      </div>
    </SectionCard>
  );
}
