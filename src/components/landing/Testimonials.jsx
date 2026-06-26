const items = [
  {
    name: "Aarav Mehta",
    role: "Head of Data, Lumen",
    initials: "AM",
    quote: "Nexable cut our pipeline build time from weeks to hours. The AI agents are eerily good.",
  },
  {
    name: "Sofía Romero",
    role: "VP Engineering, Vertex",
    initials: "SR",
    quote: "It's the first automation tool our entire org actually loves to use. Beautifully crafted.",
  },
  {
    name: "Kenji Tanaka",
    role: "CTO, Polaris",
    initials: "KT",
    quote: "We replaced three vendors with Nexable and our reliability has never been higher.",
  },
];

import Icon from "./Icon.jsx";

function Stars() {
  return (
    <div className="flex gap-0.5 text-yellow" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} name="star" size={16} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-yellow">Testimonials</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold">
            Loved by teams that <span className="text-gradient">ship.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((t) => (
            <figure key={t.name} className="card-surface p-7 flex flex-col transition-all hover:-translate-y-1">
              <Stars />
              <blockquote className="mt-5 text-lg leading-relaxed text-text">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-white/5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-yellow to-orange text-bg font-mono font-bold">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-text">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
