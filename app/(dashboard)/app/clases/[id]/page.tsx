import Link from "next/link";
import { notFound } from "next/navigation";
import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { LockedNotice } from "@/components/ui/LockedNotice";
import { getLesson, lessons } from "@/data/courses";
import { getAgent } from "@/data/agents";
import { currentUser } from "@/data/user";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return lessons.map((l) => ({ id: l.id }));
}

export default async function ClaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = getLesson(id);
  if (!lesson) return notFound();

  const canAccess = lesson.access === "free" || currentUser.membership === "active";
  const agent = lesson.agentSlug ? getAgent(lesson.agentSlug) : undefined;

  return (
    <div className="mx-auto max-w-4xl">
      <Link href="/app/clases" className="mb-4 inline-flex items-center gap-1.5 text-sm link-muted">
        <Icon name="arrow" className="h-4 w-4 rotate-180" /> Mis clases
      </Link>

      {canAccess ? (
        <div className={cn("relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-line bg-gradient-to-br", lesson.cover)}>
          <div className="absolute inset-0 grid-bg opacity-30" />
          <button className="grid h-16 w-16 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition hover:scale-105">
            <Icon name="play" className="h-7 w-7" />
          </button>
        </div>
      ) : (
        <LockedNotice />
      )}

      <div className="mt-6">
        <DashHeading
          title={lesson.title}
          subtitle={`${lesson.duration} · nivel ${lesson.level}`}
          action={lesson.access === "premium" ? <Badge tone="neon"><Icon name="lock" className="h-3 w-3" /> Premium</Badge> : <Badge tone="ia">Gratis</Badge>}
        />
        <p className="text-sm text-muted">{lesson.description}</p>

        {agent && canAccess && (
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface/50 p-4">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-cyan/10 text-cyan"><Icon name={agent.icon} /></span>
            <div className="flex-1">
              <p className="text-xs text-muted">Agente recomendado para esta clase</p>
              <p className="text-sm font-semibold">{agent.name}</p>
            </div>
            <Link href={`/app/agentes/${agent.slug}`} className="btn-ia">Usar agente</Link>
          </div>
        )}
      </div>
    </div>
  );
}
