import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Aurora } from "@/components/Aurora";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  Sparkles, Wand2, Image as ImageIcon, Film, Code2, Megaphone, Search, Briefcase,
  Lightbulb, Share2, Languages, Camera, ArrowRight, Check, Zap, Brain, Copy
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PromptForge AI — Turn Ordinary Prompts Into AI Masterpieces" },
      { name: "description", content: "Generate professional prompts for ChatGPT, Gemini, Claude, Midjourney, Flux, Veo, Runway, Kling and Sora — in seconds." },
      { property: "og:title", content: "PromptForge AI" },
      { property: "og:description", content: "Turn ordinary prompts into AI masterpieces." },
    ],
  }),
  component: Landing,
});

const MODELS = ["ChatGPT", "Gemini", "Claude", "Midjourney", "Flux", "Veo", "Kling", "Runway", "Sora", "Stable Diffusion"];

const FEATURES = [
  { icon: Sparkles, title: "AI Prompt Optimization", desc: "Rewrites your prompt with clarity, context and structure." },
  { icon: ImageIcon, title: "Image Prompt Enhancement", desc: "Adds composition, lighting, lens, palette, negatives." },
  { icon: Film, title: "Video Prompt Structuring", desc: "Scene-by-scene breakdowns for Veo, Sora, Runway, Kling." },
  { icon: Camera, title: "Camera & Lighting Suggestions", desc: "Cinematic angles, lens, mood lighting baked in." },
  { icon: Brain, title: "Scene Breakdown", desc: "Shot lists, transitions, sound design and color grading." },
  { icon: Code2, title: "Coding Prompts", desc: "Specs, constraints, edge cases & tests for any stack." },
  { icon: Megaphone, title: "Marketing Prompts", desc: "Audience, hooks, CTAs and conversion-tuned copy." },
  { icon: Search, title: "SEO Content Prompts", desc: "Keywords, intent, outlines and meta guidance." },
  { icon: Briefcase, title: "Business Prompts", desc: "Memos, one-pagers, decks with structure baked in." },
  { icon: Languages, title: "Multi-language Support", desc: "Optimize prompts in any language Gemini speaks." },
  { icon: Lightbulb, title: "Character Consistency", desc: "Anchors for recurring characters across scenes." },
  { icon: Share2, title: "Social Media Prompts", desc: "Reels, threads, carousels with platform-native hooks." },
];

const STEPS = [
  { n: "01", title: "Paste your prompt", desc: "Drop in any rough idea — one line is enough." },
  { n: "02", title: "AI enhances it", desc: "We rewrite for clarity, structure and your target model." },
  { n: "03", title: "Copy & use anywhere", desc: "Ship to ChatGPT, Gemini, Midjourney, Sora, Veo, Runway…" },
];

const TESTIMONIALS = [
  { q: "PromptForge cut our Midjourney iteration time in half.", a: "Maya R.", r: "Art Director, Lumen Studio" },
  { q: "The scene-by-scene Sora output is gold. We ship cinematic ads on Mondays now.", a: "Diego P.", r: "Creative Lead, Northwind" },
  { q: "Our marketing team writes one line and gets a launch brief. Wild.", a: "Hana K.", r: "Head of Growth, Orbital" },
];

function Landing() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <Aurora />
      <Nav />
      <Hero />
      <ModelsStrip />
      <HowItWorks />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="relative z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Logo />
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground transition">Features</a>
          <a href="#how" className="hover:text-foreground transition">How it works</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/auth" className="hidden text-sm text-muted-foreground hover:text-foreground sm:inline">Sign in</Link>
          <Link to="/auth">
            <Button className="btn-hero rounded-full px-5">Get started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative z-10 px-6 pt-16 pb-24 sm:pt-24 sm:pb-32">
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground"
        >
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-accent animate-pulse-glow" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Powered by Gemini · Built for creators
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl"
        >
          Turn Ordinary Prompts
          <br />
          Into <span className="text-gradient">AI Masterpieces</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg"
        >
          Generate professional prompts for ChatGPT, Gemini, Claude, Midjourney, Flux, Veo, Runway, Kling, Sora and more.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to="/auth">
            <Button size="lg" className="btn-hero rounded-full px-7 text-base">
              <Wand2 className="mr-2 h-4 w-4" /> Enhance a Prompt
            </Button>
          </Link>
          <a href="#how">
            <Button size="lg" variant="outline" className="rounded-full border-white/15 bg-white/5 px-7 text-base hover:bg-white/10">
              Try Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mx-auto mt-16 max-w-4xl"
        >
          <HeroVisualization />
        </motion.div>
      </div>
    </section>
  );
}

function HeroVisualization() {
  return (
    <div className="glass-strong relative overflow-hidden rounded-2xl p-1 shadow-[var(--shadow-elevated)]">
      <div className="grid gap-1 rounded-xl bg-background/40 p-4 sm:grid-cols-2 sm:p-6">
        <div className="rounded-lg border border-white/5 bg-black/30 p-4 text-left">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-300" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="ml-2">Your prompt</span>
          </div>
          <p className="mt-4 font-mono text-sm text-muted-foreground">
            <span className="text-foreground">a girl in a cyberpunk city at night</span>
          </p>
        </div>
        <div className="rounded-lg border border-primary/20 bg-gradient-to-br from-primary/10 to-accent/5 p-4 text-left">
          <div className="flex items-center gap-2 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span className="shine-text font-medium">Enhanced by PromptForge</span>
          </div>
          <pre className="mt-4 whitespace-pre-wrap font-mono text-[12.5px] leading-relaxed text-foreground/90">
{`Subject: solitary woman, neon-lit
Environment: rain-soaked Tokyo alley
Lighting: cyan/magenta neon, soft rim
Camera: 35mm anamorphic, low angle
Style: cinematic, Blade Runner 2049
Negative: blurry, low-detail, text`}
          </pre>
        </div>
      </div>
    </div>
  );
}

function ModelsStrip() {
  return (
    <section className="relative z-10 border-y border-white/5 bg-background/40 px-6 py-10">
      <p className="mb-6 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">Optimized for</p>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3">
        {MODELS.map((m) => (
          <span key={m} className="glass rounded-full px-4 py-2 text-sm text-foreground/80">{m}</span>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="How it works" title="From idea to perfect prompt in 3 steps" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass relative rounded-2xl p-7"
            >
              <div className="font-display text-5xl text-gradient">{s.n}</div>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              {i < STEPS.length - 1 && (
                <div className="absolute right-0 top-1/2 hidden h-px w-10 -translate-y-1/2 translate-x-full bg-gradient-to-r from-white/20 to-transparent md:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Features" title="Everything you need to write better prompts" />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.05 }}
              className="group glass relative overflow-hidden rounded-2xl p-6 transition hover:border-primary/40"
            >
              <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-0 transition group-hover:opacity-30" style={{ background: "var(--gradient-primary)", filter: "blur(40px)" }} />
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Loved by creators" title="Teams ship faster with PromptForge" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.a} className="glass rounded-2xl p-6">
              <p className="text-foreground/90">“{t.q}”</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full" style={{ background: "var(--gradient-primary)" }} />
                <div>
                  <div className="text-sm font-medium">{t.a}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative z-10 px-6 pb-24">
      <div className="mx-auto max-w-5xl">
        <div className="glass-strong relative overflow-hidden rounded-3xl px-8 py-16 text-center">
          <div className="absolute inset-0 -z-10 opacity-60" style={{ background: "var(--gradient-aurora)", filter: "blur(60px)" }} />
          <h2 className="font-display text-3xl font-bold sm:text-5xl">
            Stop guessing. Start shipping <span className="text-gradient">AI gold.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Sign up free and enhance your first prompt in under 30 seconds.</p>
          <div className="mt-8 flex justify-center">
            <Link to="/auth">
              <Button size="lg" className="btn-hero rounded-full px-8 text-base">
                <Zap className="mr-2 h-4 w-4" /> Get started free
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 px-6 py-10 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} PromptForge AI. Crafted with <Copy className="inline h-3 w-3" /> by makers, for makers.
    </footer>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-accent/80">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">{title}</h2>
    </div>
  );
}
