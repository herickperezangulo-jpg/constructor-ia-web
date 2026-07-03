import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { AdminTable } from "@/components/admin/AdminTable";
import { skills } from "@/data/catalog";

export const metadata = { title: "Gestión de skills" };

export default function AdminSkillsPage() {
  return (
    <div>
      <DashHeading
        title="Gestión de skills"
        subtitle="Administra las habilidades y sus clases relacionadas"
        action={<button className="btn-primary"><Icon name="bolt" className="h-4 w-4" /> Nueva skill</button>}
      />
      <AdminTable
        columns={["Skill", "Nivel", "Clases"]}
        rows={skills.map((s) => [
          <span key="t" className="flex items-center gap-2 font-medium"><Icon name={s.icon} className="h-4 w-4 text-cyan" /> {s.name}</span>,
          <span key="n" className="capitalize text-muted">{s.level}</span>,
          <span key="l" className="text-muted">{s.lessons}</span>,
        ])}
      />
    </div>
  );
}
