import { AppShell } from "@/components/layout/AppShell";
import { dashboardNav } from "@/lib/nav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell nav={dashboardNav} variant="campus">
      {children}
    </AppShell>
  );
}
