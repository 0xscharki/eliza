import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, Sparkles, Cpu, Waves } from "lucide-react";
import "./App.css";

type Agent = {
    id: string;
    name: string;
};

const accents = [
    "from-orange-400/80 via-rose-400/60 to-fuchsia-500/70",
    "from-sky-400/80 via-cyan-300/60 to-emerald-400/70",
    "from-violet-400/80 via-indigo-400/60 to-sky-400/70",
    "from-amber-300/80 via-orange-400/60 to-rose-500/70",
    "from-emerald-300/80 via-teal-400/60 to-cyan-500/70",
    "from-pink-400/80 via-fuchsia-400/60 to-purple-500/70",
];

const icons = [Sparkles, Cpu, Waves];

function initials(name: string) {
    return name
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? "")
        .join("");
}

function AgentCard({
    agent,
    index,
    onSelect,
}: {
    agent: Agent;
    index: number;
    onSelect: () => void;
}) {
    const accent = accents[index % accents.length];
    const Icon = icons[index % icons.length];
    return (
        <button
            onClick={onSelect}
            onMouseMove={(e) => {
                const t = e.currentTarget;
                const r = t.getBoundingClientRect();
                t.style.setProperty("--x", `${e.clientX - r.left}px`);
                t.style.setProperty("--y", `${e.clientY - r.top}px`);
            }}
            style={{ animationDelay: `${120 + index * 80}ms` }}
            className="spotlight border-gradient rise-in group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 text-left transition-transform duration-300 hover:-translate-y-1"
        >
            <div className="glass absolute inset-0 rounded-2xl" />

            <div
                className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${accent} opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-80`}
            />

            <div className="relative z-10 flex items-start justify-between">
                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-lg shadow-black/30 ring-1 ring-white/20`}
                >
                    <span className="text-sm font-semibold tracking-tight">
                        {initials(agent.name) || (
                            <Icon className="h-5 w-5" strokeWidth={2} />
                        )}
                    </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-emerald-300">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    online
                </span>
            </div>

            <div className="relative z-10 mt-10">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">
                    Agent
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-white">
                    {agent.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                    Real-time persona · low-latency responses
                </p>
            </div>

            <div className="relative z-10 mt-8 flex items-center justify-between">
                <div className="flex -space-x-1.5">
                    {[0, 1, 2].map((i) => (
                        <span
                            key={i}
                            className={`h-2 w-2 rounded-full bg-gradient-to-br ${accent} opacity-${70 - i * 20}`}
                        />
                    ))}
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-white/70 transition-colors group-hover:text-white">
                    Start chat
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
            </div>
        </button>
    );
}

function AgentCardSkeleton({ index }: { index: number }) {
    return (
        <div
            style={{ animationDelay: `${index * 80}ms` }}
            className="rise-in relative h-60 overflow-hidden rounded-2xl"
        >
            <div className="glass absolute inset-0 rounded-2xl" />
            <div className="relative z-10 flex h-full animate-pulse flex-col justify-between p-6">
                <div className="h-12 w-12 rounded-xl bg-white/10" />
                <div className="space-y-3">
                    <div className="h-3 w-16 rounded-full bg-white/10" />
                    <div className="h-5 w-40 rounded-full bg-white/10" />
                    <div className="h-3 w-56 rounded-full bg-white/5" />
                </div>
            </div>
        </div>
    );
}

function Agents() {
    const navigate = useNavigate();
    const { data: agents, isLoading } = useQuery({
        queryKey: ["agents"],
        queryFn: async () => {
            const res = await fetch("/api/agents");
            const data = await res.json();
            return data.agents as Agent[];
        },
    });

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
            <div className="aurora" />
            <div className="grain" />
            <div className="pointer-events-none absolute inset-0 z-[1] dot-grid" />

            <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 md:px-10 md:py-14">
                <header className="rise-in flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="relative flex h-8 w-8 items-center justify-center">
                            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-orange-400 via-rose-500 to-fuchsia-500 opacity-90 blur-[2px]" />
                            <div className="relative flex h-full w-full items-center justify-center rounded-lg bg-black/50 ring-1 ring-white/15">
                                <Sparkles className="h-4 w-4 text-white" />
                            </div>
                        </div>
                        <span className="font-display text-base font-semibold tracking-tight text-white">
                            eliza<span className="text-white/40">.os</span>
                        </span>
                    </div>
                    <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-xs text-white/70 backdrop-blur md:flex">
                        <span className="rounded-full bg-white/10 px-3 py-1 text-white">
                            Agents
                        </span>
                        <a className="px-3 py-1 transition-colors hover:text-white">
                            Docs
                        </a>
                        <a className="px-3 py-1 transition-colors hover:text-white">
                            Characters
                        </a>
                        <a className="px-3 py-1 transition-colors hover:text-white">
                            API
                        </a>
                    </nav>
                    <div className="hidden items-center gap-2 md:flex">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 backdrop-blur">
                            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            system nominal
                        </span>
                    </div>
                </header>

                <section className="mt-20 flex flex-1 flex-col items-center text-center md:mt-28">
                    <div
                        className="rise-in inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/70 backdrop-blur"
                        style={{ animationDelay: "80ms" }}
                    >
                        <Sparkles className="h-3 w-3 text-orange-300" />
                        <span>
                            Multi-agent runtime ·{" "}
                            <span className="text-white">v0.1.7</span>
                        </span>
                    </div>

                    <h1
                        className="rise-in font-display mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[0.95] tracking-tight text-white md:text-7xl"
                        style={{ animationDelay: "160ms" }}
                    >
                        Choose the mind{" "}
                        <span className="text-gradient">
                            you want to talk to.
                        </span>
                    </h1>

                    <p
                        className="rise-in mt-6 max-w-xl text-balance text-base leading-relaxed text-white/60 md:text-lg"
                        style={{ animationDelay: "240ms" }}
                    >
                        A fleet of autonomous personas built on the Eliza
                        runtime. Pick one to start a conversation — each has its
                        own memory, tools and vibe.
                    </p>
                </section>

                <section className="mt-16 md:mt-20">
                    <div className="mb-5 flex items-end justify-between">
                        <div>
                            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/40">
                                Live roster
                            </p>
                            <h2 className="font-display mt-1 text-xl font-medium text-white">
                                Available agents
                            </h2>
                        </div>
                        <span className="text-xs text-white/40">
                            {isLoading
                                ? "syncing…"
                                : `${agents?.length ?? 0} online`}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {isLoading
                            ? Array.from({ length: 6 }).map((_, i) => (
                                  <AgentCardSkeleton key={i} index={i} />
                              ))
                            : agents?.map((agent, i) => (
                                  <AgentCard
                                      key={agent.id}
                                      agent={agent}
                                      index={i}
                                      onSelect={() => navigate(`/${agent.id}`)}
                                  />
                              ))}

                        {!isLoading && agents?.length === 0 && (
                            <div className="sm:col-span-2 lg:col-span-3">
                                <div className="glass rounded-2xl p-10 text-center">
                                    <p className="text-sm text-white/60">
                                        No agents are running. Start one from
                                        the CLI to see it appear here.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                <footer className="mt-20 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/40 md:flex-row">
                    <span>
                        © {new Date().getFullYear()} Eliza — crafted with a lot
                        of gradients.
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/60">
                            ⌘
                        </kbd>
                        <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/60">
                            K
                        </kbd>
                        <span>to search agents</span>
                    </span>
                </footer>
            </div>
        </div>
    );
}

export default Agents;
