import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";


const links = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-500 ${
            scrolled ? "glass shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)]" : "bg-transparent"
          }`}
          aria-label="Primary"
        >
          <a href="#home" className="flex items-center gap-2 group">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-yellow to-orange text-bg font-mono font-extrabold shadow-[0_8px_24px_-6px_rgba(255,200,1,0.45)] transition-transform group-hover:rotate-6">
              N
            </span>
            <span className="font-mono text-lg font-bold tracking-tight">Nexable</span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative px-4 py-2 text-sm text-text-muted hover:text-text transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <a href="#login" className="text-sm text-text-muted hover:text-text transition-colors">
              Sign in
            </a>
            <a
              href="#cta"
              className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-yellow to-orange px-4 py-2 text-sm font-semibold text-bg transition-all hover:shadow-[0_10px_30px_-8px_rgba(255,200,1,0.6)] hover:-translate-y-0.5"
            >
              Get started
              <Icon name="chevron-right" size={14} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            className="md:hidden grid h-10 w-10 place-items-center rounded-xl glass"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 right-0 h-0.5 bg-text transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 right-0 h-0.5 bg-text transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </nav>

        <div
          className={`md:hidden grid transition-all duration-300 ease-out ${
            open ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="glass rounded-2xl p-3 flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 rounded-xl text-text-muted hover:bg-white/5 hover:text-text"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href="#cta"
                  onClick={() => setOpen(false)}
                  className="block text-center rounded-xl bg-yellow px-4 py-3 text-sm font-semibold text-bg"
                >
                  Get started
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
