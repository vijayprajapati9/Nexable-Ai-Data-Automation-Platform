interface Step {
  n: string;
  title: string;
  desc: string;
}

const steps: Step[] = [
  {
    n: "01",
    title: "Connect",
    desc: "Plug in your databases, SaaS apps, files and APIs in a few clicks. 300+ ready-made connectors.",
  },
  {
    n: "02",
    title: "Automate",
    desc: "Compose pipelines visually or describe them in natural language. AI agents handle the rest.",
  },
  {
    n: "03",
    title: "Scale",
    desc: "Ship to production with versioning, observability and SLAs built in from day one.",
  },
];

export default function Workflow() {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-yellow">Workflow</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold">
            From idea to production in <span className="text-gradient">three steps.</span>
          </h2>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="hidden md:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-yellow/40 to-transparent"
          />
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {steps.map((s, i) => (
              <li
                key={s.n}
                className="card-surface p-7 text-center group transition-all hover:-translate-y-1.5"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <span className="relative mx-auto grid h-24 w-24 place-items-center rounded-full bg-bg border border-yellow/30 font-mono text-2xl font-extrabold text-yellow shadow-[0_0_40px_-10px_rgba(255,200,1,0.5)]">
                  {s.n}
                  <span className="absolute inset-0 rounded-full border border-yellow/30 animate-ping opacity-40" />
                </span>
                <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm text-text-muted leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
