import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { enhancePrompt } from "@/lib/enhance.functions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { Copy, Download, Loader2, Sparkles, Wand2, Zap, ScrollText } from "lucide-react";

const PROMPT_TYPES = [
  { v: "general", l: "General" },
  { v: "image", l: "Image Generation" },
  { v: "video", l: "Video Generation" },
  { v: "coding", l: "Coding" },
  { v: "marketing", l: "Marketing" },
  { v: "seo", l: "SEO" },
  { v: "business", l: "Business" },
  { v: "research", l: "Research" },
  { v: "social", l: "Social Media" },
];

const MODELS = ["ChatGPT", "Gemini", "Claude", "Midjourney", "Flux", "Veo", "Kling", "Runway", "Sora"];

const MODES = [
  { v: "improve", l: "Improve" }, { v: "expand", l: "Expand" }, { v: "shorten", l: "Shorten" },
  { v: "professionalize", l: "Professionalize" }, { v: "creative", l: "Creative" },
  { v: "marketing", l: "Marketing" }, { v: "technical", l: "Technical" }, { v: "viral", l: "Viral" },
];

export const Route = createFileRoute("/_authenticated/enhancer")({
  head: () => ({ meta: [{ title: "Enhancer · PromptForge AI" }] }),
  component: Enhancer,
});

function Enhancer() {
  const qc = useQueryClient();
  const fn = useServerFn(enhancePrompt);
  const [prompt, setPrompt] = useState("");
  const [promptType, setPromptType] = useState("general");
  const [targetModel, setTargetModel] = useState("ChatGPT");
  const [creativity, setCreativity] = useState(60);
  const [length, setLength] = useState<"short" | "medium" | "long">("medium");

  const mutation = useMutation({
    mutationFn: (mode?: string) => fn({ data: { prompt, promptType, targetModel, creativity, length, mode } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["dashboard"] });
      qc.invalidateQueries({ queryKey: ["history"] });
    },
    onError: (e: any) => toast.error(e.message ?? "Enhancement failed"),
  });

  const result = mutation.data;

  function copyOut() {
    if (!result) return;
    navigator.clipboard.writeText(result.enhanced);
    toast.success("Copied");
  }
  function download(ext: "txt" | "md") {
    if (!result) return;
    const blob = new Blob([result.enhanced], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `promptforge.${ext}`; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-7xl">
      <header className="mb-8">
        <p className="text-sm text-accent/80">Prompt enhancer</p>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Forge a better prompt</h1>
        <p className="mt-1 text-sm text-muted-foreground">Paste anything. Pick a model. Ship a masterpiece.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input */}
        <div className="glass-strong rounded-2xl p-6">
          <Label className="text-xs uppercase tracking-widest text-muted-foreground">Your prompt</Label>
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. a girl in a cyberpunk city at night"
            className="mt-2 min-h-[180px] resize-none border-white/10 bg-black/30 font-mono text-sm"
          />

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Prompt type">
              <Select value={promptType} onValueChange={setPromptType}>
                <SelectTrigger className="bg-black/30 border-white/10"><SelectValue /></SelectTrigger>
                <SelectContent>{PROMPT_TYPES.map((t) => <SelectItem key={t.v} value={t.v}>{t.l}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Target model">
              <Select value={targetModel} onValueChange={setTargetModel}>
                <SelectTrigger className="bg-black/30 border-white/10"><SelectValue /></SelectTrigger>
                <SelectContent>{MODELS.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label={`Creativity: ${creativity}`}>
              <Slider value={[creativity]} min={0} max={100} step={5} onValueChange={(v) => setCreativity(v[0])} />
            </Field>
            <Field label="Length">
              <Select value={length} onValueChange={(v) => setLength(v as any)}>
                <SelectTrigger className="bg-black/30 border-white/10"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Short</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="long">Long</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </div>

          <Button
            disabled={!prompt || mutation.isPending}
            onClick={() => mutation.mutate(undefined)}
            className="btn-hero mt-6 w-full rounded-full"
          >
            {mutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Enhance prompt
          </Button>

          <div className="mt-5">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">One-click modes</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {MODES.map((m) => (
                <button
                  key={m.v}
                  disabled={!prompt || mutation.isPending}
                  onClick={() => mutation.mutate(m.v)}
                  className="glass rounded-full px-3 py-1.5 text-xs text-foreground/90 transition hover:border-primary/40 disabled:opacity-50"
                >
                  <Zap className="mr-1 inline h-3 w-3 text-accent" />
                  {m.l}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output */}
        <div className="glass-strong rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> Enhanced prompt
            </Label>
            <div className="flex gap-1">
              <Button size="sm" variant="ghost" onClick={copyOut} disabled={!result}><Copy className="h-4 w-4" /></Button>
              <Button size="sm" variant="ghost" onClick={() => download("txt")} disabled={!result}><Download className="h-4 w-4" /></Button>
              <Button size="sm" variant="ghost" onClick={() => download("md")} disabled={!result}><ScrollText className="h-4 w-4" /></Button>
            </div>
          </div>

          <div className="mt-3 min-h-[260px] rounded-lg border border-white/10 bg-black/30 p-4">
            {mutation.isPending ? (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Forging your prompt…
              </div>
            ) : result ? (
              <pre className="whitespace-pre-wrap font-mono text-sm text-foreground/90">{result.enhanced}</pre>
            ) : (
              <p className="text-sm text-muted-foreground">Your enhanced prompt will appear here.</p>
            )}
          </div>

          {result?.scores && (
            <div className="mt-5">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Quality scores</p>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {(["clarity", "creativity", "detail", "optimization"] as const).map((k) => (
                  <ScoreBar key={k} label={k} value={(result.scores as any)[k]} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/30 p-3">
      <div className="flex items-center justify-between text-xs">
        <span className="capitalize text-muted-foreground">{label}</span>
        <span className="font-semibold text-foreground">{value}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: "var(--gradient-primary)" }} />
      </div>
    </div>
  );
}