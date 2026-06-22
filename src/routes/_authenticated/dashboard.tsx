import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getDashboardStats } from "@/lib/enhance.functions";
import { Sparkles, FileText, Star, Coins, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard · PromptForge AI" }] }),
  component: Dashboard,
});

function Dashboard() {
  const fn = useServerFn(getDashboardStats);
  const { data } = useQuery({ queryKey: ["dashboard"], queryFn: () => fn() });

  const stats = [
    { label: "Total prompts", value: data?.totalPrompts ?? 0, icon: FileText, color: "from-violet-500 to-fuchsia-500" },
    { label: "Saved", value: data?.savedPrompts ?? 0, icon: Sparkles, color: "from-indigo-500 to-cyan-500" },
    { label: "Favorites", value: data?.favorites ?? 0, icon: Star, color: "from-amber-400 to-rose-500" },
    { label: "Credits", value: data?.credits ?? 0, icon: Coins, color: "from-emerald-400 to-cyan-400" },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-accent/80">Welcome back</p>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">{data?.profile?.full_name ?? "Creator"}</h1>
        </div>
        <Link to="/enhancer">
          <Button className="btn-hero rounded-full">New enhancement <ArrowRight className="ml-2 h-4 w-4" /></Button>
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-2xl p-5">
            <div className={`inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${s.color} text-white`}>
              <s.icon className="h-4 w-4" />
            </div>
            <div className="mt-4 font-display text-3xl font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Link to="/enhancer" className="glass-strong group relative overflow-hidden rounded-2xl p-7 transition hover:border-primary/40">
          <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full opacity-20 transition group-hover:opacity-40" style={{ background: "var(--gradient-primary)", filter: "blur(40px)" }} />
          <h3 className="font-display text-xl font-semibold">Enhance a prompt</h3>
          <p className="mt-2 text-sm text-muted-foreground">Paste rough text, choose a model and get a polished prompt.</p>
          <ArrowRight className="mt-6 h-5 w-5 text-primary" />
        </Link>
        <Link to="/history" className="glass-strong group relative overflow-hidden rounded-2xl p-7 transition hover:border-accent/40">
          <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full opacity-20 transition group-hover:opacity-40" style={{ background: "linear-gradient(135deg, #06B6D4, #7C3AED)", filter: "blur(40px)" }} />
          <h3 className="font-display text-xl font-semibold">View history</h3>
          <p className="mt-2 text-sm text-muted-foreground">Search, filter and reuse every prompt you've enhanced.</p>
          <ArrowRight className="mt-6 h-5 w-5 text-accent" />
        </Link>
      </div>
    </div>
  );
}