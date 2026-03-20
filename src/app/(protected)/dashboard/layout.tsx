import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { EscalationProvider } from "@/context/EscalationContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <EscalationProvider>
      <DashboardLayout>{children}</DashboardLayout>
    </EscalationProvider>
  );
}
