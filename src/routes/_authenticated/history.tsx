import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listPrompts, togglePromptSaved, toggleFavorite } from "@/lib/enhance.functions";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Copy, Star, Bookmark, Search } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/history")({
  head: () => ({ meta: [{ title: "History · PromptForge AI" }] }),
  component: HistoryPage,
});

function HistoryPage() {
  const fn = useServerFn(listPrompts);
  const saveFn = useServerFn(togglePromptSaved);
  const favFn = useServerFn(toggleFavorite);
  const qc = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["history"], queryFn: () => fn() });

  const [q, setQ] = useState("");
  const [model, setModel] = useState("all");
  const [type, setType] = useState("all");

  const filtered = useMemo(() => data.filter((p) =>
    (model === "all" || p.target_model === model) &&
    (type === "all" || p.prompt_type === type) &&
    (!q || `${p.original_prompt} ${p.enhanced_prompt}`.toLowerCase().includes(q.toLowerCase()))
  ), [data, q, model, type]);

  const models = Array.from(new Set(data.map((p) => p.target_model)));
  const types = Array.from(new Set(data.map((p) => p.prompt_type)));

  const save = useMutation({
    mutationFn: (v: { id: string; saved: boolean }) => saveFn({ data: v }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["history"] }),
  });
  const fav = useMutation({
    mutationFn: (v: { promptId: string; favorite: boolean }) => favFn({ data: v }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["favorites"] }); qc.invalidateQueries({ queryKey: ["dashboard"] }); },
  });

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Prompt history</h1>
      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search prompts…" className="pl-9 bg-white/5 border-white/10" />
        </div>
        <Select value={model} onValueChange={setModel}>
          <SelectTrigger className="w-40 bg-white/5 border-white/10"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All models</SelectItem>
            {models.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-40 bg-white/5 border-white/10"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            {types.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-6 grid gap-3">
        {filtered.length === 0 && (
          <div className="glass rounded-2xl p-10 text-center text-muted-foreground">No prompts yet — head to the Enhancer.</div>
        )}
        {filtered.map((p) => (
          <article key={p.id} className="glass rounded-2xl p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="rounded-full bg-primary/15 px-2 py-0.5 text-primary">{p.prompt_type}</span>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-accent">{p.target_model}</span>
              <span>{new Date(p.created_at).toLocaleString()}</span>
            </div>
            <p className="mt-3 line-clamp-1 text-sm text-muted-foreground">› {p.original_prompt}</p>
            <pre className="mt-2 max-h-44 overflow-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-black/30 p-3 font-mono text-xs text-foreground/90">{p.enhanced_prompt}</pre>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(p.enhanced_prompt); toast.success("Copied"); }}>
                <Copy className="mr-1 h-3.5 w-3.5" /> Copy
              </Button>
              <Button size="sm" variant="ghost" onClick={() => save.mutate({ id: p.id, saved: !p.saved })}>
                <Bookmark className={`mr-1 h-3.5 w-3.5 ${p.saved ? "fill-primary text-primary" : ""}`} /> {p.saved ? "Saved" : "Save"}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => fav.mutate({ promptId: p.id, favorite: true })}>
                <Star className="mr-1 h-3.5 w-3.5" /> Favorite
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}