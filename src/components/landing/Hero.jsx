import AINetwork from "./AINetwork.jsx";
import Icon from "./Icon.jsx";


const stats = [
  { value: "12M+", label: "Tasks automated daily" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "4.9/5", label: "Customer rating" },
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[520px] w-[820px] rounded-full bg-yellow/20 blur-[140px] animate-glow parallax-slow" />
        <div className="absolute top-40 -left-32 h-[420px] w-[420px] rounded-full bg-orange/15 blur-[120px] animate-glow parallax-fast" style={{ animationDelay: "2s" }} />
        <div className="absolute top-10 -right-32 h-[420px] w-[420px] rounded-full bg-card/60 blur-[120px] animate-glow parallax-fast" style={{ animationDelay: "4s" }} />
        <AINetwork className="absolute top-10 right-[-6%] w-[640px] max-w-[60vw] opacity-60 parallax-slow hidden md:block" />
        <AINetwork className="absolute bottom-0 left-[-8%] w-[520px] max-w-[55vw] opacity-40 parallax-fast hidden md:block" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="text-center max-w-4xl mx-auto">
          <span
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-text-muted animate-fade-in"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-yellow animate-pulse" />
            New · Agentic workflows v2 is live
          </span>

          <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] animate-fade-up">
            <span className="text-text">Automate your data</span>
            <br />
            <span className="text-gradient">with AI that thinks.</span>
          </h1>

          <p
            className="mt-6 mx-auto max-w-2xl text-base sm:text-lg text-text-muted animate-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            Nexable is the AI-native automation platform for modern teams. Connect any
            source, deploy AI agents, and scale workflows — all from one beautiful workspace.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center justify-center gap-3 animate-fade-up"
            style={{ animationDelay: "140ms" }}
          >
            <a
              href="#cta"
              className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-yellow to-orange px-6 py-3.5 text-sm font-semibold text-bg transition-all hover:-translate-y-0.5 hover:glow-yellow shadow-[0_10px_40px_-10px_rgba(255,200,1,0.55)]"
            >
              Start automating free
              <Icon name="chevron-right" size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="group inline-flex items-center gap-2 rounded-xl glass px-6 py-3.5 text-sm font-semibold text-text hover:bg-white/5 transition-all"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-yellow/15 text-yellow transition-transform group-hover:scale-110">
                <Icon name="play" size={12} fill="currentColor" strokeWidth={0} />
              </span>
              Watch demo
            </a>
          </div>
        </div>

        {/* product mock */}
        <div
          className="relative mt-16 sm:mt-20 mx-auto max-w-5xl animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          <div className="card-surface relative p-2 sm:p-3 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]">
            <div className="rounded-2xl bg-bg/80 p-5 sm:p-8">
              <div className="flex items-center gap-2 pb-4 border-b border-white/5">
                <span className="h-3 w-3 rounded-full bg-orange/80" />
                <span className="h-3 w-3 rounded-full bg-yellow/80" />
                <span className="h-3 w-3 rounded-full bg-text-muted/30" />
                <span className="ml-3 font-mono text-xs text-text-muted">nexable.app / workflows</span>
              </div>
              <div className="grid grid-cols-12 gap-4 pt-6">
                <div className="col-span-12 sm:col-span-4 space-y-3">
                  {["Sources", "Agents", "Transforms", "Destinations"].map((t, i) => (
                    <div
                      key={t}
                      className="group/row relative flex items-center gap-3 rounded-xl bg-white/[0.03] px-3 py-2.5 border border-white/5 overflow-hidden hover:border-yellow/30 transition-colors"
                      style={{ animationDelay: `${i * 200}ms` }}
                    >
                      <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-yellow/30 to-orange/30 font-mono text-xs font-bold">{i + 1}</span>
                      <span className="text-sm text-text-muted">{t}</span>
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-yellow shadow-[0_0_10px_2px_rgba(255,200,1,0.6)] animate-pulse" style={{ animationDelay: `${i * 300}ms` }} />
                      <span aria-hidden className="row-shimmer" />
                    </div>
                  ))}
                </div>
                <div className="col-span-12 sm:col-span-8">
                  <div className="relative h-56 sm:h-64 rounded-xl bg-gradient-to-br from-card/40 to-bg/40 border border-white/5 overflow-hidden">
                    {/* animated bars */}
                    <div className="absolute inset-x-4 bottom-4 flex items-end gap-1.5 h-20">
                      {Array.from({ length: 28 }).map((_, i) => (
                        <span
                          key={i}
                          className="flex-1 rounded-sm bg-gradient-to-t from-yellow/10 to-yellow/60 animate-bar"
                          style={{ animationDelay: `${i * 80}ms`, animationDuration: `${2.4 + (i % 5) * 0.2}s` }}
                        />
                      ))}
                    </div>
                    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 220" fill="none" aria-hidden>
                      <defs>
                        <linearGradient id="ln" x1="0" x2="1">
                          <stop offset="0" stopColor="#FFC801" />
                          <stop offset="1" stopColor="#FF9932" />
                        </linearGradient>
                      </defs>
                      <path d="M0 170 C 60 120, 120 180, 180 110 S 320 40, 400 80 L 400 220 L 0 220 Z" fill="url(#ln)" opacity="0.10" />
                      <path
                        id="line-path"
                        d="M0 170 C 60 120, 120 180, 180 110 S 320 40, 400 80"
                        stroke="url(#ln)" strokeWidth="2.5" fill="none"
                        strokeDasharray="900" strokeDashoffset="900"
                        className="animate-draw"
                      />
                      {[40, 100, 160, 220, 280, 340].map((x, i) => (
                        <circle key={x} cx={x} cy={[150, 130, 145, 95, 70, 85][i]} r="3" fill="#FFC801">
                          <animate attributeName="r" values="3;5;3" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
                        </circle>
                      ))}
                      <circle r="4" fill="#FFC801" filter="drop-shadow(0 0 6px #FFC801)">
                        <animateMotion dur="6s" repeatCount="indefinite" rotate="auto">
                          <mpath href="#line-path" />
                        </animateMotion>
                      </circle>
                    </svg>
                    <div className="absolute top-3 left-3 text-xs font-mono text-text-muted">events / hour</div>
                    <div className="absolute top-3 right-3 text-xs font-mono text-yellow flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-yellow animate-pulse" /> +128.4%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* floating cards */}
          <div className="hidden sm:block absolute -left-8 top-24 w-56 card-surface p-4 animate-float">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-yellow text-bg font-bold">AI</span>
              <div>
                <p className="text-sm font-semibold">Agent deployed</p>
                <p className="text-xs text-text-muted">2.4s · 4 tools</p>
              </div>
            </div>
          </div>
          <div className="hidden sm:block absolute -right-6 bottom-10 w-60 card-surface p-4 animate-float-slow">
            <p className="text-xs text-text-muted">Pipeline status</p>
            <p className="mt-1 text-sm font-semibold">All systems normal</p>
            <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-4/5 bg-gradient-to-r from-yellow to-orange" />
            </div>
          </div>
        </div>

        {/* stats */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="card-surface p-6 text-center transition-transform hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${260 + i * 40}ms` }}
            >
              <p className="font-mono text-3xl sm:text-4xl font-extrabold text-gradient">{s.value}</p>
              <p className="mt-2 text-sm text-text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
