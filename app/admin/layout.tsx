import { AppShell } from "@/components/layout/AppShell";
import { adminNav } from "@/lib/nav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // TODO producción: proteger con middleware — solo rol "admin".
  return (
    <AppShell nav={adminNav} variant="admin">
      {children}
    </AppShell>
  );
}
