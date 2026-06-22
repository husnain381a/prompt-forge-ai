import { Link } from "@tanstack/react-router";

export function Logo({ to = "/" as const }: { to?: "/" }) {
  return (
    <Link to={to} className="flex items-center gap-2 group">
      <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: "var(--gradient-primary)" }}>
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2 L4 7 L12 12 L20 7 Z" />
          <path d="M4 12 L12 17 L20 12" />
          <path d="M4 17 L12 22 L20 17" />
        </svg>
        <span className="absolute inset-0 rounded-lg opacity-50 blur-md -z-10" style={{ background: "var(--gradient-primary)" }} />
      </span>
      <span className="font-display text-base font-semibold tracking-tight">
        Prompt<span className="text-gradient">Forge</span>
      </span>
    </Link>
  );
}