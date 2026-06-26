import { useState, useEffect, useCallback } from "react";
import Icon from "./Icon";

interface Feature {
  title: string;
  desc: string;
  icon: "bolt" | "chart-pie" | "agent" | "flow" | "shield" | "link";
  span: string;
  accent: string;
}

const features: Feature[] = [
  {
    title: "AI Automation",
    desc: "Trigger intelligent automations across your stack with natural language rules.",
    icon: "bolt",
    span: "lg:col-span-2 lg:row-span-2",
    accent: "from-yellow/30 to-orange/10",
  },
  {
    title: "Smart Analytics",
    desc: "Real-time dashboards powered by predictive ML models.",
    icon: "chart-pie",
    span: "lg:col-span-2",
    accent: "from-orange/25 to-yellow/5",
  },
  {
    title: "AI Agents",
    desc: "Deploy autonomous agents that use your tools and data.",
    icon: "agent",
    span: "lg:col-span-2",
    accent: "from-yellow/20 to-card/10",
  },
  {
    title: "Workflow Builder",
    desc: "Drag, drop, and ship workflows in minutes — no code required.",
    icon: "flow",
    span: "lg:col-span-2",
    accent: "from-yellow/25 to-orange/10",
  },
  {
    title: "Security",
    desc: "SOC 2 Type II, HIPAA & GDPR ready. End-to-end encryption.",
    icon: "shield",
    span: "lg:col-span-1",
    accent: "from-orange/30 to-card/20",
  },
  {
    title: "Integrations",
    desc: "300+ native connectors. REST, GraphQL & webhooks out of the box.",
    icon: "link",
    span: "lg:col-span-1",
    accent: "from-yellow/20 to-orange/10",
  },
];

interface FeatureCardProps {
  f: Feature;
  index: number;
  onHover: (index: number) => void;
  onLeave: () => void;
}

function FeatureCard({ f, index, onHover, onLeave }: FeatureCardProps) {
  return (
    <article
      onMouseEnter={() => onHover(index)}
      onMouseLeave={onLeave}
      className={`group relative card-surface overflow-hidden p-7 transition-all duration-500 hover:-translate-y-1 hover:border-yellow/30 ${f.span}`}
    >
      <div
        aria-hidden
        className={`absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br ${f.accent} blur-3xl opacity-60 transition-all duration-700 group-hover:scale-125 group-hover:opacity-90`}
      />
      <div className="relative">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 border border-white/10 text-yellow transition-all duration-500 group-hover:rotate-6 group-hover:bg-yellow group-hover:text-bg group-hover:shadow-[0_10px_30px_-10px_rgba(255,200,1,0.6)]">
          <Icon name={f.icon} size={22} />
        </span>
        <h3 className="mt-5 text-xl font-bold text-text">{f.title}</h3>
        <p className="mt-2 text-sm text-text-muted leading-relaxed">{f.desc}</p>
      </div>
    </article>
  );
}

interface AccordionItemProps {
  f: Feature;
  open: boolean;
  onClick: () => void;
}

function AccordionItem({ f, open, onClick }: AccordionItemProps) {
  return (
    <div className="card-surface overflow-hidden">
      <button
        onClick={onClick}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
      >
        <span className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 border border-white/10 text-yellow">
            <Icon name={f.icon} size={18} />
          </span>
          <span className="font-semibold">{f.title}</span>
        </span>
        <span className={`text-yellow transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          <Icon name="chevron-down" size={18} />
        </span>
      </button>
      <div className={`grid transition-all duration-400 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm text-text-muted leading-relaxed">{f.desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function Features() {
  // Active index for both desktop hover and mobile accordion
  const [activeIdx, setActiveIdx] = useState<number>(0);
  // Track if we're in mobile view
  const [isMobile, setIsMobile] = useState<boolean>(false);
  // Track hover state separately to distinguish from accordion clicks
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Handle hover on bento cards (desktop)
  const handleCardHover = useCallback((index: number) => {
    setHoveredIdx(index);
    setActiveIdx(index);
  }, []);

  const handleCardLeave = useCallback(() => {
    setHoveredIdx(null);
  }, []);

  // Detect breakpoint changes and preserve context
  useEffect(() => {
    const checkMobile = () => {
      const isCurrentlyMobile = window.innerWidth < 1024; // lg breakpoint
      
      // If transitioning from desktop to mobile while hovering
      if (!isMobile && isCurrentlyMobile && hoveredIdx !== null) {
        // Transfer hovered index to accordion state
        setActiveIdx(hoveredIdx);
      }
      
      setIsMobile(isCurrentlyMobile);
    };

    // Initial check
    checkMobile();

    // Listen for resize
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [isMobile, hoveredIdx]);

  // Handle accordion toggle (mobile)
  const handleAccordionToggle = useCallback((index: number) => {
    setActiveIdx(activeIdx === index ? -1 : index);
  }, [activeIdx]);

  return (
    <section id="features" className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-yellow">Features</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold">
            A toolkit built for <span className="text-gradient">modern data teams.</span>
          </h2>
          <p className="mt-4 text-text-muted">
            Everything you need to ship reliable, AI-native data products — from
            ingestion to insights, in one cohesive platform.
          </p>
        </div>

        {/* Desktop bento */}
        <div className="hidden lg:grid mt-14 grid-cols-4 grid-rows-3 gap-5 auto-rows-[180px]">
          {features.map((f, index) => (
            <FeatureCard 
              key={f.title} 
              f={f} 
              index={index}
              onHover={handleCardHover}
              onLeave={handleCardLeave}
            />
          ))}
        </div>

        {/* Mobile / tablet accordion */}
        <div className="lg:hidden mt-10 flex flex-col gap-3">
          {features.map((f, i) => (
            <AccordionItem
              key={f.title}
              f={f}
              open={activeIdx === i}
              onClick={() => handleAccordionToggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
