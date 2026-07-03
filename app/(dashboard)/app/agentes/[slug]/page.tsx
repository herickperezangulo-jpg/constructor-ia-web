import { notFound } from "next/navigation";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { AgentChat } from "@/components/agents/AgentChat";
import { agents, getAgent } from "@/data/agents";

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export default async function AgentChatPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const agent = getAgent(slug);
  if (!agent) return notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/app/agentes" className="mb-2 inline-flex items-center gap-1.5 text-sm link-muted">
        <Icon name="arrow" className="h-4 w-4 rotate-180" /> Agentes IA
      </Link>
      <AgentChat agent={agent} />
    </div>
  );
}
