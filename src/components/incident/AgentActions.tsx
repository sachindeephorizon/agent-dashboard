"use client";

import { SectionCard } from "@/components/ui/SectionCard";
import { Video, Phone, MessageSquare, PhoneCall, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActionButton {
  label: string;
  icon: React.ReactNode;
  variant: "red" | "green" | "zinc" | "zinc-outline";
  onClick?: () => void;
}

const actionButtons: ActionButton[] = [
  {
    label: "Video Call",
    icon: <Video className="w-4 h-4" />,
    variant: "red",
  },
  {
    label: "Audio Call",
    icon: <Phone className="w-4 h-4" />,
    variant: "green",
  },
  {
    label: "Send SMS",
    icon: <MessageSquare className="w-4 h-4" />,
    variant: "zinc",
  },
  {
    label: "Emergency Contact",
    icon: <PhoneCall className="w-4 h-4" />,
    variant: "zinc-outline",
  },
];

const variantStyles = {
  red: "bg-red-600 hover:bg-red-700 text-white",
  green: "bg-emerald-600 hover:bg-emerald-700 text-white",
  zinc: "bg-zinc-700 hover:bg-zinc-600 text-zinc-200",
  "zinc-outline": "border border-zinc-600 hover:bg-zinc-800 text-zinc-300",
};

export function AgentActions() {
  return (
    <SectionCard title="Agent Actions">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {actionButtons.map((btn) => (
          <button
            key={btn.label}
            onClick={btn.onClick}
            className={cn(
              "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
              variantStyles[btn.variant]
            )}
          >
            {btn.icon}
            {btn.label}
          </button>
        ))}
      </div>

      <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 px-4 py-3 text-sm font-semibold text-white transition-colors">
        <AlertCircle className="w-4 h-4" />
        Escalate to Emergency Services
      </button>
    </SectionCard>
  );
}
