import { PageHero } from "@/components/ui/PageHero";
import { CourseCard } from "@/components/ui/CourseCard";
import { courses } from "@/data/courses";

export const metadata = { title: "Training" };

export default function TrainingPage() {
  return (
    <>
      <PageHero
        image="/brand/hero-main.png"
        eyebrow="Training"
        title="Programas y rutas de aprendizaje"
        subtitle="Desde el Protocolo 0 hasta la construcción de una empresa AEC de 20K USD/mes. Clases prácticas, aplicables y ordenadas por ruta."
      />
      <section className="container-x py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
      </section>
    </>
  );
}
