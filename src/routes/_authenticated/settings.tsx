import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getDashboardStats, updateProfile } from "@/lib/enhance.functions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [{ title: "Settings · PromptForge AI" }] }),
  component: Settings,
});

function Settings() {
  const fn = useServerFn(getDashboardStats);
  const updFn = useServerFn(updateProfile);
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["dashboard"], queryFn: () => fn() });
  const [name, setName] = useState("");

  useEffect(() => { if (data?.profile?.full_name) setName(data.profile.full_name); }, [data?.profile?.full_name]);

  const mutation = useMutation({
    mutationFn: () => updFn({ data: { full_name: name } }),
    onSuccess: () => { toast.success("Profile updated"); qc.invalidateQueries({ queryKey: ["dashboard"] }); },
    onError: (e: any) => toast.error(e.message),
  });

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Account settings</h1>
      <div className="mt-8 glass-strong rounded-2xl p-7">
        <h2 className="font-semibold">Profile</h2>
        <div className="mt-5 grid gap-4">
          <div>
            <Label>Email</Label>
            <Input value={data?.profile?.email ?? ""} disabled className="mt-1.5 bg-white/5 border-white/10" />
          </div>
          <div>
            <Label>Full name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 bg-white/5 border-white/10" />
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-primary/15 px-3 py-1 text-xs text-primary">{data?.profile?.plan?.toUpperCase()}</span>
            <span className="text-sm text-muted-foreground">{data?.credits ?? 0} credits remaining</span>
          </div>
          <Button onClick={() => mutation.mutate()} disabled={mutation.isPending || !name} className="btn-hero w-fit rounded-full">
            Save changes
          </Button>
        </div>
      </div>
    </div>
  );
}