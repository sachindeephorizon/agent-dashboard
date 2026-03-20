"use client";

import { useState } from "react";
import { X, Phone, Copy, Star, ShieldAlert, HeartPulse, Flame, UserRound, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type EscalationCategory = "police" | "ambulance" | "fire" | "emergency-contact" | null;

interface Contact {
  name: string;
  number: string;
  nearest?: boolean;
}

interface IncidentContext {
  userName: string;
  incident: string;
  location: string;
  time: string;
  coordinates: string;
}

interface EscalationModalProps {
  open: boolean;
  onClose: () => void;
  highlightCategory?: EscalationCategory;
  context?: IncidentContext;
}

const defaultContext: IncidentContext = {
  userName: "Anjali Deka",
  incident: "Emergency Button",
  location: "Zoo Road, Guwahati",
  time: "14:30 IST",
  coordinates: "26.1854°N, 91.7523°E",
};

interface DirectorySection {
  key: EscalationCategory;
  label: string;
  icon: React.ReactNode;
  contacts: Contact[];
}

const directory: DirectorySection[] = [
  {
    key: "police",
    label: "Police",
    icon: <ShieldAlert className="w-3.5 h-3.5" />,
    contacts: [
      { name: "National Emergency", number: "100" },
      { name: "Guwahati City PCR", number: "0361-2630000" },
      { name: "Zoo Road PS", number: "0361-2XXXXXX", nearest: true },
      { name: "Women's PS Guwahati", number: "0361-2XXXXXX" },
    ],
  },
  {
    key: "ambulance",
    label: "Ambulance / Medical",
    icon: <HeartPulse className="w-3.5 h-3.5" />,
    contacts: [
      { name: "National Ambulance", number: "108" },
      { name: "GMCH Emergency", number: "0361-2529457" },
      { name: "Downtown Hospital", number: "0361-2XXXXXX" },
    ],
  },
  {
    key: "fire",
    label: "Fire",
    icon: <Flame className="w-3.5 h-3.5" />,
    contacts: [
      { name: "National Fire", number: "101" },
      { name: "Guwahati Fire Station", number: "0361-2XXXXXX" },
    ],
  },
  {
    key: "emergency-contact",
    label: "User's Emergency Contact",
    icon: <UserRound className="w-3.5 h-3.5" />,
    contacts: [
      { name: "Suresh Deka (Father)", number: "+91-97XXXXXXXX" },
    ],
  },
];

export function EscalationModal({
  open,
  onClose,
  highlightCategory = null,
  context = defaultContext,
}: EscalationModalProps) {
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(context.coordinates);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const now = new Date();
  const logTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-zinc-900 border border-zinc-700 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900 rounded-t-2xl">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-400" />
            <h2 className="text-base font-bold text-zinc-100">
              Escalation Panel — Emergency Services
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-4 space-y-5">
          {/* Incident Context */}
          <div className="rounded-lg border border-teal-500/30 bg-teal-500/5 p-4 space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-teal-400 mb-2">
              Incident Context (Auto-Populated)
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              <p className="text-zinc-400">
                User: <span className="text-zinc-200 font-medium">{context.userName}</span>
              </p>
              <p className="text-zinc-400">
                Incident: <span className="text-zinc-200 font-medium">{context.incident}</span>
              </p>
              <p className="text-zinc-400">
                Location: <span className="text-zinc-200 font-medium">{context.location}</span>
              </p>
              <p className="text-zinc-400">
                Time: <span className="text-zinc-200 font-medium">{context.time}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-xs text-zinc-500">
                Coordinates: <span className="font-mono text-zinc-400">{context.coordinates}</span>
              </p>
              <button
                onClick={handleCopy}
                className="text-xs text-teal-400 hover:text-teal-300 font-medium flex items-center gap-1"
              >
                <Copy className="w-3 h-3" />
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* Directory selector */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-zinc-400 font-medium">Directory:</span>
            <div className="relative">
              <select className="appearance-none rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1 pr-7 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 cursor-pointer">
                <option value="Guwahati">Guwahati</option>
                <option value="Delhi NCR">Delhi NCR</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
            </div>
            <span className="text-xs text-emerald-400 flex items-center gap-1">
              ✓ Auto-detected from incident location
            </span>
          </div>

          {/* Directory Sections */}
          {directory.map((section) => {
            const isHighlighted = highlightCategory === section.key;
            return (
              <div key={section.key}>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className={cn(
                    section.key === "police" ? "text-blue-400" :
                    section.key === "ambulance" ? "text-amber-400" :
                    section.key === "fire" ? "text-red-400" :
                    "text-violet-400"
                  )}>
                    {section.icon}
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    {section.label}
                  </p>
                </div>
                <div className="space-y-1.5">
                  {section.contacts.map((contact) => (
                    <div
                      key={contact.name}
                      className={cn(
                        "flex items-center justify-between rounded-lg border px-4 py-2.5",
                        isHighlighted
                          ? "border-teal-500/40 bg-teal-500/5"
                          : "border-zinc-800 bg-zinc-800/50",
                        contact.nearest && "border-emerald-500/40 bg-emerald-500/5"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-zinc-200">{contact.name}</span>
                        {contact.nearest && (
                          <span className="flex items-center gap-1 text-[10px] text-amber-400 font-medium">
                            <Star className="w-3 h-3" /> Nearest to user
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-mono text-zinc-400">{contact.number}</span>
                        <button className="flex items-center gap-1 rounded-md bg-emerald-500 hover:bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors">
                          <Phone className="w-3 h-3" /> Dial
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Escalation Log */}
          <div className="space-y-2 pt-2">
            <p className="text-sm font-semibold text-zinc-200">Escalation Log</p>
            <div className="rounded-lg border border-zinc-800 bg-zinc-800/50 px-4 py-2.5">
              <span className="text-xs font-mono text-teal-400 mr-2">{logTime}</span>
              <span className="text-sm text-zinc-300">Escalation panel opened — Agent: Ravi Kumar</span>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Escalation notes (e.g. PCR dispatched, ETA 8 mins, officer name...)"
              rows={2}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm text-zinc-200 placeholder-zinc-500 transition focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500/30 resize-none"
            />
          </div>

          {/* Footer Actions */}
          <div className="flex items-center gap-3 pt-1 pb-2">
            <button className="flex-1 rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors">
              Log Escalation & Notify Manager
            </button>
            <button
              onClick={onClose}
              className="rounded-lg border border-zinc-600 px-5 py-2.5 text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
