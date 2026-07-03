import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { AdminTable } from "@/components/admin/AdminTable";
import { cn } from "@/lib/utils";

export const metadata = { title: "Gestión de usuarios" };

const users = [
  { name: "Herick", email: "acesinfoproductos@gmail.com", role: "admin", status: "active", color: "from-cyan to-neon" },
  { name: "Andrea R.", email: "andrea@correo.com", role: "student", status: "active", color: "from-cyan/60 to-neon/40" },
  { name: "Diego M.", email: "diego@correo.com", role: "student", status: "active", color: "from-ia/60 to-cyan/40" },
  { name: "Lucía T.", email: "lucia@correo.com", role: "student", status: "trial", color: "from-neon/60 to-ia/40" },
  { name: "Marcos P.", email: "marcos@correo.com", role: "lead", status: "inactive", color: "from-faint to-muted" },
];

export default function AdminUsuariosPage() {
  return (
    <div>
      <DashHeading
        title="Gestión de usuarios"
        subtitle="Roles, membresías y estado de acceso (sincronizado con Skool)"
        action={<div className="flex gap-2"><input placeholder="Buscar usuario..." className="input !py-2 hidden sm:block" /></div>}
      />
      <AdminTable
        columns={["Usuario", "Correo", "Rol", "Membresía"]}
        rows={users.map((u) => [
          <span key="t" className="flex items-center gap-2.5 font-medium">
            <span className={cn("grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br text-xs font-bold text-[#04121a]", u.color)}>{u.name[0]}</span>
            {u.name}
          </span>,
          <span key="e" className="text-muted">{u.email}</span>,
          <Badge key="r" tone={u.role === "admin" ? "neon" : u.role === "student" ? "cyan" : "muted"}>{u.role}</Badge>,
          <span key="s" className="flex items-center gap-1.5 text-muted">
            <span className={cn("h-2 w-2 rounded-full", u.status === "active" ? "bg-ia" : u.status === "trial" ? "bg-cyan" : "bg-faint")} />
            {u.status}
          </span>,
        ])}
      />
      <p className="mt-4 flex items-center gap-2 text-xs text-faint">
        <Icon name="shield" className="h-4 w-4 text-ia" />
        El estado de membresía se sincroniza automáticamente desde Skool (activo / inactivo).
      </p>
    </div>
  );
}
