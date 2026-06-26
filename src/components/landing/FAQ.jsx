import { useState } from "react";
import Icon from "./Icon.jsx";


const faqs = [
  {
    q: "How fast can I get started?",
    a: "Most teams ship their first production workflow within an hour. Sign up, connect a source, and use a template or describe what you need in natural language.",
  },
  {
    q: "Do you offer a free plan?",
    a: "Yes. Starter is free forever for individuals and includes 1,000 tasks per month and 5 workflows.",
  },
  {
    q: "Is my data secure?",
    a: "Absolutely. We're SOC 2 Type II, HIPAA and GDPR compliant. Data is encrypted in transit and at rest. Enterprise plans support private deployments.",
  },
  {
    q: "Can I bring my own LLM?",
    a: "Yes — connect OpenAI, Anthropic, Google, or a self-hosted model. You can route different steps to different providers per workflow.",
  },
  {
    q: "Do you support on-prem deployment?",
    a: "Enterprise customers can deploy Nexable inside their own VPC on AWS, GCP, or Azure with full air-gapped support.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5">
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-yellow">FAQ</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold">
            Questions, <span className="text-gradient">answered.</span>
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="card-surface overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 p-6 text-left"
                >
                  <span className="text-base sm:text-lg font-semibold text-text">{f.q}</span>
                  <span
                    className={`shrink-0 grid h-9 w-9 place-items-center rounded-full bg-white/5 border border-white/10 text-yellow transition-all duration-300 ${
                      isOpen ? "rotate-180 bg-yellow/15 border-yellow/30" : ""
                    }`}
                  >
                    <Icon name="chevron-down" size={18} />
                  </span>
                </button>
                <div className={`grid transition-all duration-400 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm text-text-muted leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
