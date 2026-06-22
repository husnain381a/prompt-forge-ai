import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listFavorites, toggleFavorite } from "@/lib/enhance.functions";
import { Button } from "@/components/ui/button";
import { Copy, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/favorites")({
  head: () => ({ meta: [{ title: "Favorites · PromptForge AI" }] }),
  component: Favorites,
});

function Favorites() {
  const fn = useServerFn(listFavorites);
  const favFn = useServerFn(toggleFavorite);
  const qc = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["favorites"], queryFn: () => fn() });

  const remove = useMutation({
    mutationFn: (promptId: string) => favFn({ data: { promptId, favorite: false } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["favorites"] }),
  });

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Favorites</h1>
      <p className="mt-1 text-sm text-muted-foreground">Your hand-picked prompts.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {data.length === 0 && (
          <div className="glass col-span-full rounded-2xl p-10 text-center text-muted-foreground">No favorites yet.</div>
        )}
        {data.map((row: any) => {
          const p = row.prompts;
          if (!p) return null;
          return (
            <article key={row.prompt_id} className="glass rounded-2xl p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-primary/15 px-2 py-0.5 text-primary">{p.prompt_type}</span>
                  <span className="rounded-full bg-accent/15 px-2 py-0.5 text-accent">{p.target_model}</span>
                </div>
                <Button size="sm" variant="ghost" onClick={() => remove.mutate(row.prompt_id)}><X className="h-4 w-4" /></Button>
              </div>
              <p className="mt-3 line-clamp-1 text-xs text-muted-foreground">› {p.original_prompt}</p>
              <pre className="mt-2 max-h-44 overflow-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-black/30 p-3 font-mono text-xs text-foreground/90">{p.enhanced_prompt}</pre>
              <Button size="sm" variant="ghost" className="mt-3" onClick={() => { navigator.clipboard.writeText(p.enhanced_prompt); toast.success("Copied"); }}>
                <Copy className="mr-1 h-3.5 w-3.5" /> Copy
              </Button>
            </article>
          );
        })}
      </div>
    </div>
  );
}