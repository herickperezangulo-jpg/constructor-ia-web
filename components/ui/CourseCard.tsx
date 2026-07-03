import { Icon } from "./Icon";
import { Badge } from "./primitives";
import { cn, levelColor } from "@/lib/utils";
import { publicAsset } from "@/lib/assets";
import type { Course } from "@/lib/types";

export function CourseCard({ course, href }: { course: Course; href?: string }) {
  const Wrapper: any = href ? "a" : "div";
  const img = publicAsset(course.image);
  return (
    <Wrapper href={href} className="card group block overflow-hidden hover:border-cyan/40">
      <div className={cn("relative flex h-32 items-center justify-center overflow-hidden bg-gradient-to-br", course.cover)}>
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={course.title} className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 grid-bg opacity-40" />
        {!img && <Icon name="cube" className="h-10 w-10 text-white/70" />}
        <span className="absolute right-3 top-3">
          {course.access === "premium" ? <Badge tone="neon"><Icon name="lock" className="h-3 w-3" /> Premium</Badge> : <Badge tone="ia">Gratis</Badge>}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2">
          <Badge>{course.tag}</Badge>
          <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize", levelColor(course.level))}>{course.level}</span>
        </div>
        <h3 className="mt-3 font-semibold leading-snug">{course.title}</h3>
        <p className="mt-1.5 text-sm text-muted line-clamp-2">{course.description}</p>
        <p className="mt-4 flex items-center gap-1.5 text-xs text-faint">
          <Icon name="play" className="h-4 w-4" /> {course.lessons} clases
        </p>
      </div>
    </Wrapper>
  );
}
