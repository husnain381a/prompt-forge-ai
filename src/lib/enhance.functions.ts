import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const InputSchema = z.object({
  prompt: z.string().min(1).max(8000),
  promptType: z.string().default("general"),
  targetModel: z.string().default("chatgpt"),
  creativity: z.number().min(0).max(100).default(60),
  length: z.enum(["short", "medium", "long"]).default("medium"),
  mode: z.string().optional(), // improve | expand | shorten | professionalize | creative | marketing | technical | viral
});

function buildSystemPrompt(type: string, model: string, creativity: number, length: string, mode?: string) {
  const lengthHint = length === "short" ? "concise (~80 words)" : length === "long" ? "richly detailed (300+ words)" : "well-structured (~180 words)";
  const temp = creativity > 75 ? "highly creative and bold" : creativity > 40 ? "balanced and professional" : "precise and conservative";
  const modeLine = mode ? `\nApply transformation mode: ${mode.toUpperCase()}.` : "";

  const typeRules: Record<string, string> = {
    general: "Optimize for clarity, context, explicit goals, output format, and constraints.",
    image: `Format as labeled blocks:
Subject:
Environment:
Composition:
Lighting:
Style:
Color Palette:
Camera:
Technical Quality:
Negative Prompt:`,
    video: `Break into Scene 1, Scene 2, Scene 3 (each with Duration, Action, Camera Movement, Lighting, Environment, Audio). Then add: Shot List, Cinematic Transitions, Character Descriptions, Sound Design, Music Mood, Color Grading, Technical Rendering. Optimize for ${model}.`,
    coding: "Specify language/framework, inputs, outputs, constraints, edge cases, performance, style. Ask for tests when appropriate.",
    marketing: "Define audience, tone, channel, CTA, value props, hooks, and KPIs.",
    seo: "Include primary/secondary keywords, search intent, target word count, headings outline (H1-H3), meta description guidance.",
    business: "Specify role, deliverable, audience, constraints, success criteria, and required format (memo / one-pager / report).",
    research: "Define research question, scope, sources to include/exclude, methodology, and required citation style.",
    social: "Specify platform, hook, format (carousel / reel / thread), CTA, hashtags, and tone.",
  };

  const rules = typeRules[type] ?? typeRules.general;

  return `You are PromptForge AI, an elite prompt engineer.
Transform the user's raw prompt into an optimized prompt for ${model}.
Tone: ${temp}. Length: ${lengthHint}.${modeLine}

Rules:
- Output ONLY the enhanced prompt. No preamble, no explanation, no markdown code fences.
- ${rules}
- Preserve the user's intent. Add missing context, structure, and specifics.`;
}

function scorePrompt(text: string) {
  const len = text.length;
  const wordCount = text.split(/\s+/).length;
  const hasStructure = /:\s|\n-|\n\d\./.test(text);
  const lexical = new Set(text.toLowerCase().match(/\b\w{4,}\b/g) ?? []).size;
  const clarity = Math.min(100, Math.round(50 + Math.min(50, wordCount / 4)));
  const detail = Math.min(100, Math.round(40 + lexical / 2));
  const creativity = Math.min(100, Math.round(45 + (len % 40) + (hasStructure ? 10 : 0)));
  const optimization = Math.min(100, Math.round((hasStructure ? 70 : 50) + Math.min(30, wordCount / 8)));
  return { clarity, detail, creativity, optimization };
}

async function callGemini(systemPrompt: string, userPrompt: string, apiKey: string): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: { temperature: 0.85, maxOutputTokens: 2048 },
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${errText.slice(0, 300)}`);
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join("\n") ?? "";
  if (!text) throw new Error("Gemini returned no content");
  return text.trim();
}

export const enhancePrompt = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data, context }) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("Missing GEMINI_API_KEY. Add it in project secrets.");

    const system = buildSystemPrompt(data.promptType, data.targetModel, data.creativity, data.length, data.mode);
    const enhanced = await callGemini(system, data.prompt, apiKey);
    const scores = scorePrompt(enhanced);

    const { data: row, error } = await context.supabase
      .from("prompts")
      .insert({
        user_id: context.userId,
        original_prompt: data.prompt,
        enhanced_prompt: enhanced,
        prompt_type: data.promptType,
        target_model: data.targetModel,
        scores,
      })
      .select("id, enhanced_prompt, scores, created_at")
      .single();
    if (error) throw error;

    return { id: row!.id, enhanced, scores };
  });

export const listPrompts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("prompts")
      .select("id, original_prompt, enhanced_prompt, prompt_type, target_model, scores, saved, created_at")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw error;
    return data ?? [];
  });

export const togglePromptSaved = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid(), saved: z.boolean() }).parse(input))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("prompts").update({ saved: data.saved }).eq("id", data.id);
    if (error) throw error;
    return { ok: true };
  });

export const toggleFavorite = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ promptId: z.string().uuid(), favorite: z.boolean() }).parse(input))
  .handler(async ({ data, context }) => {
    if (data.favorite) {
      const { error } = await context.supabase
        .from("favorites")
        .insert({ user_id: context.userId, prompt_id: data.promptId });
      if (error && !`${error.message}`.includes("duplicate")) throw error;
    } else {
      const { error } = await context.supabase
        .from("favorites")
        .delete()
        .eq("user_id", context.userId)
        .eq("prompt_id", data.promptId);
      if (error) throw error;
    }
    return { ok: true };
  });

export const listFavorites = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("favorites")
      .select("prompt_id, prompts(id, original_prompt, enhanced_prompt, prompt_type, target_model, created_at)")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  });

export const getDashboardStats = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const [{ count: total }, { count: saved }, { count: favs }, { data: profile }] = await Promise.all([
      context.supabase.from("prompts").select("id", { count: "exact", head: true }),
      context.supabase.from("prompts").select("id", { count: "exact", head: true }).eq("saved", true),
      context.supabase.from("favorites").select("id", { count: "exact", head: true }),
      context.supabase.from("profiles").select("full_name, email, plan, credits").eq("id", context.userId).maybeSingle(),
    ]);
    return {
      totalPrompts: total ?? 0,
      savedPrompts: saved ?? 0,
      favorites: favs ?? 0,
      credits: profile?.credits ?? 0,
      profile: profile ?? null,
    };
  });

export const updateProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ full_name: z.string().min(1).max(120) }).parse(input))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("profiles")
      .update({ full_name: data.full_name })
      .eq("id", context.userId);
    if (error) throw error;
    return { ok: true };
  });