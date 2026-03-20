import { PagePlaceholder } from "@/components/dashboard/PagePlaceholder";
import { Users } from "lucide-react";

export default function ManagerViewPage() {
  return (
    <PagePlaceholder
      icon={Users}
      title="Manager View"
      description="Overview of agent performance, shift coverage, and team metrics."
    />
  );
}
