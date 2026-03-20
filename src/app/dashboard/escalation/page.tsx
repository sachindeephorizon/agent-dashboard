import { PagePlaceholder } from "@/components/dashboard/PagePlaceholder";
import { AlertTriangle } from "lucide-react";

export default function EscalationPanelPage() {
  return (
    <PagePlaceholder
      icon={AlertTriangle}
      title="Escalation Panel"
      description="Review escalated incidents requiring immediate supervisor attention and action."
    />
  );
}
