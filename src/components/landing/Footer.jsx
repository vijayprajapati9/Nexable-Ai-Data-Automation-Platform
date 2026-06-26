const cols = [
  { title: "Company", links: ["About", "Careers", "Press", "Blog"] },
  { title: "Resources", links: ["Docs", "Changelog", "Guides", "API"] },
  { title: "Contact", links: ["Sales", "Support", "Partners", "Security"] },
];

const socials = ["Twitter", "LinkedIn", "GitHub", "YouTube"];

export default function Footer() {
  return (
    <footer id="cta" className="relative border-t border-white/5 pt-20 pb-10 mt-10">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-20 h-72 bg-gradient-to-b from-yellow/10 to-transparent blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="card-surface p-8 sm:p-12 text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold">
            Ready to <span className="text-gradient">automate everything?</span>
          </h2>
          <p className="mt-4 text-text-muted max-w-xl mx-auto">
            Join thousands of teams shipping faster with Nexable. Free forever for individuals.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#" className="rounded-xl bg-yellow px-6 py-3.5 text-sm font-semibold text-bg hover:-translate-y-0.5 hover:glow-yellow transition-all">
              Start free
            </a>
            <a href="#" className="rounded-xl glass px-6 py-3.5 text-sm font-semibold text-text hover:bg-white/5 transition-all">
              Book a demo
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-yellow to-orange text-bg font-mono font-extrabold">
                N
              </span>
              <span className="font-mono text-lg font-bold">Nexable</span>
            </div>
            <p className="mt-4 text-sm text-text-muted max-w-xs">
              The AI-native data automation platform for modern teams.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-text hover:text-yellow transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">© {new Date().getFullYear()} Nexable Inc. All rights reserved.</p>
          <ul className="flex items-center gap-4">
            {socials.map((s) => (
              <li key={s}>
                <a href="#" className="text-xs text-text-muted hover:text-yellow transition-colors">{s}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
