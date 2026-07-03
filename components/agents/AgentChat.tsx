"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Agent } from "@/lib/types";

type Msg = { role: "user" | "assistant"; content: string };

export function AgentChat({ agent }: { agent: Agent }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  async function send(text: string) {
    const message = text.trim();
    if (!message || loading) return;
    const history = messages;
    setMessages((m) => [...m, { role: "user", content: message }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch(`/api/agents/${agent.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.reply ?? data.error ?? "Error." }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "No se pudo conectar. Intenta de nuevo." }]);
    } finally {
      setLoading(false);
      requestAnimationFrame(() => endRef.current?.scrollIntoView({ behavior: "smooth" }));
    }
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-line pb-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-cyan/20 to-neon/10 text-cyan"><Icon name={agent.icon} /></span>
        <div className="flex-1">
          <h1 className="font-semibold">{agent.name}</h1>
          <p className="text-xs text-muted">{agent.category} · conectado a IA</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto py-6">
        {messages.length === 0 && (
          <div className="mx-auto max-w-lg text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-cyan/10 text-cyan shadow-glow"><Icon name={agent.icon} className="h-7 w-7" /></span>
            <h2 className="mt-4 font-display text-lg font-bold">{agent.name}</h2>
            <p className="mt-1 text-sm text-muted">{agent.description}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {agent.starters.map((s) => (
                <button key={s} onClick={() => send(s)} className="chip hover:border-cyan/50 hover:text-ink">{s}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm ${m.role === "user" ? "bg-gradient-to-r from-cyan to-neon text-[#04121a]" : "border border-line bg-elevated text-ink"}`}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl border border-line bg-elevated px-4 py-3">
              <span className="flex gap-1">
                <span className="h-2 w-2 animate-pulse-soft rounded-full bg-cyan" />
                <span className="h-2 w-2 animate-pulse-soft rounded-full bg-cyan [animation-delay:.2s]" />
                <span className="h-2 w-2 animate-pulse-soft rounded-full bg-cyan [animation-delay:.4s]" />
              </span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => { e.preventDefault(); send(input); }}
        className="flex items-center gap-2 border-t border-line pt-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Escribe a ${agent.name}...`}
          className="flex-1 rounded-xl border border-line bg-surface/60 px-4 py-3 text-sm outline-none placeholder:text-faint focus:border-cyan/60"
        />
        <button type="submit" disabled={loading || !input.trim()} className="btn-primary !px-4">
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
