import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { AdminTable } from "@/components/admin/AdminTable";
import { courses } from "@/data/courses";

export const metadata = { title: "Gestión de cursos" };

export default function AdminCursosPage() {
  return (
    <div>
      <DashHeading
        title="Gestión de cursos"
        subtitle="Crea y organiza los cursos del campus"
        action={<button className="btn-primary"><Icon name="grid" className="h-4 w-4" /> Nuevo curso</button>}
      />
      <AdminTable
        columns={["Curso", "Categoría", "Clases", "Nivel", "Acceso"]}
        rows={courses.map((c) => [
          <span key="t" className="font-medium">{c.title}</span>,
          <span key="cat" className="text-muted">{c.tag}</span>,
          <span key="l" className="text-muted">{c.lessons}</span>,
          <span key="n" className="capitalize text-muted">{c.level}</span>,
          c.access === "premium" ? <Badge key="a" tone="neon">Premium</Badge> : <Badge key="a" tone="ia">Gratis</Badge>,
        ])}
      />
    </div>
  );
}
