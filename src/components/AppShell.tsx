import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { Aurora } from "@/components/Aurora";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, Wand2, History, Star, Settings, LogOut } from "lucide-react";
import type { ReactNode } from "react";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/enhancer", label: "Enhancer", icon: Wand2 },
  { to: "/history", label: "History", icon: History },
  { to: "/favorites", label: "Favorites", icon: Star },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Aurora />
      <div className="relative z-10 flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-white/5 bg-background/40 px-4 py-6 md:flex md:flex-col">
          <Logo />
          <nav className="mt-10 flex flex-1 flex-col gap-1">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                    active ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Button variant="ghost" onClick={signOut} className="justify-start gap-3 text-muted-foreground hover:text-foreground">
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </aside>

        {/* Mobile top bar */}
        <div className="flex w-full flex-col">
          <header className="flex items-center justify-between border-b border-white/5 bg-background/40 px-4 py-3 md:hidden">
            <Logo />
            <Button size="sm" variant="ghost" onClick={signOut}><LogOut className="h-4 w-4" /></Button>
          </header>
          <nav className="flex gap-1 overflow-x-auto border-b border-white/5 bg-background/40 px-3 py-2 md:hidden">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.to);
              return (
                <Link key={item.to} to={item.to}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs ${active ? "bg-primary/20 text-foreground" : "text-muted-foreground"}`}>
                  <item.icon className="h-3.5 w-3.5" /> {item.label}
                </Link>
              );
            })}
          </nav>
          <main className="flex-1 px-4 py-6 sm:px-8 sm:py-10">{children}</main>
        </div>
      </div>
    </div>
  );
}