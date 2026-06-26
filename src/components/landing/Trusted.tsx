import Icon from "./Icon";

type IconName = "cube" | "arrow-path" | "chart-pie" | "bolt" | "agent" | "shield" | "flow" | "link" | "cog" | "arrow-trending-up";

interface Company {
  name: string;
  icon: IconName;
}

const companies: Company[] = [
  { name: "NovaCloud", icon: "cube" },
  { name: "CloudSync", icon: "arrow-path" },
  { name: "DataPulse", icon: "chart-pie" },
  { name: "PixelForge", icon: "bolt" },
  { name: "NexaSoft", icon: "agent" },
  { name: "Lumen", icon: "shield" },
  { name: "Vertex", icon: "flow" },
  { name: "Polaris", icon: "link" },
  { name: "Atlas", icon: "cog" },
  { name: "Helios", icon: "arrow-trending-up" },
];

export default function Trusted() {
  const loop = [...companies, ...companies];
  return (
    <section className="py-14 border-y border-white/5 bg-bg/60 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-5">
        <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
          Trusted by data teams at 2,000+ companies
        </p>
        <div
          className="relative mt-8 overflow-hidden"
          style={{ maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)" }}
        >
          <div className="flex w-max gap-14 animate-marquee">
            {loop.map((c, i) => (
              <span
                key={i}
                className="group inline-flex items-center gap-2.5 font-mono text-xl sm:text-2xl font-bold text-text-muted/60 hover:text-text transition-colors whitespace-nowrap"
              >
                <Icon name={c.icon} size={22} className="text-yellow/70 group-hover:text-yellow transition-colors" />
                {c.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
