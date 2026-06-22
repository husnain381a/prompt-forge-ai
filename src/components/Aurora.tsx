export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className="aurora" />
      <div className="absolute inset-0 grid-mesh opacity-40" />
      <Particles />
    </div>
  );
}

function Particles() {
  const dots = Array.from({ length: 22 });
  return (
    <div className="absolute inset-0">
      {dots.map((_, i) => {
        const left = (i * 137.5) % 100;
        const top = (i * 53.7) % 100;
        const delay = (i % 7) * 0.6;
        const size = 2 + (i % 4);
        return (
          <span
            key={i}
            className="animate-float absolute rounded-full bg-white/70"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
              opacity: 0.4,
              filter: "blur(0.5px)",
            }}
          />
        );
      })}
    </div>
  );
}