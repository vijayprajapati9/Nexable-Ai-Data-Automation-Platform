import { memo, useMemo, useState, useCallback } from "react";
import { currencies, pricingMatrix, plans, type Currency, type CurrencyCode, type Plan, type PlanName } from "../../data/pricing";
import Icon from "./Icon";

interface PriceProps {
  currency: CurrencyCode;
  planName: PlanName;
  annual: boolean;
}

// Memoized Price component with strict equality check to prevent unnecessary re-renders
const Price = memo(function Price({ currency, planName, annual }: PriceProps) {
  const sym = currencies.find((c) => c.code === currency)?.symbol ?? "$";
  const base = pricingMatrix[currency][planName];
  const value = annual ? Math.round(base * 12 * 0.8) : base;
  const suffix = annual ? "/yr" : "/mo";
  return (
    <p className="font-mono">
      <span className="text-5xl font-extrabold text-text">{sym}{value.toLocaleString()}</span>
      <span className="ml-1 text-sm text-text-muted">{suffix}</span>
    </p>
  );
}, (prevProps, nextProps) => {
  // Custom comparison: only re-render if these specific values change
  return prevProps.currency === nextProps.currency && 
         prevProps.planName === nextProps.planName && 
         prevProps.annual === nextProps.annual;
});

export default function Pricing() {
  const [annual, setAnnual] = useState(true);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  // Memoize plans array to prevent unnecessary re-renders
  const planList = useMemo(() => plans, []);
  
  // Memoize toggle handlers to prevent child re-renders
  const handleAnnualToggle = useCallback((isAnnual: boolean) => {
    setAnnual(isAnnual);
  }, []);
  
  const handleCurrencyChange = useCallback((newCurrency: CurrencyCode) => {
    setCurrency(newCurrency);
  }, []);

  return (
    <section id="pricing" className="py-24 sm:py-32 relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 h-72 bg-yellow/5 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-yellow">Pricing</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold">
            Simple, scalable <span className="text-gradient">pricing.</span>
          </h2>
          <p className="mt-4 text-text-muted">
            Switch plans anytime. Save 20% with annual billing.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div role="group" aria-label="Billing period" className="glass inline-flex rounded-full p-1">
            <button
              onClick={() => handleAnnualToggle(false)}
              className={`px-5 py-2 text-sm rounded-full font-medium transition-all ${!annual ? "bg-yellow text-bg" : "text-text-muted hover:text-text"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => handleAnnualToggle(true)}
              className={`px-5 py-2 text-sm rounded-full font-medium transition-all ${annual ? "bg-yellow text-bg" : "text-text-muted hover:text-text"}`}
            >
              Annual <span className="ml-1 text-xs opacity-80">−20%</span>
            </button>
          </div>

          <div className="glass inline-flex rounded-full p-1" role="group" aria-label="Currency">
            {currencies.map((c: Currency) => (
              <button
                key={c.code}
                onClick={() => handleCurrencyChange(c.code)}
                className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${
                  currency === c.code ? "bg-text/10 text-text" : "text-text-muted hover:text-text"
                }`}
              >
                {c.symbol} {c.code}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {planList.map((p: Plan) => (
            <article
              key={p.name}
              className={`relative card-surface p-7 transition-all hover:-translate-y-1 ${
                p.highlighted ? "border-yellow/40 glow-yellow" : ""
              }`}
            >
              {p.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-yellow px-3 py-1 text-xs font-bold text-bg font-mono">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-text-muted">{p.tagline}</p>
              <div className="mt-6">
                <Price currency={currency} planName={p.name} annual={annual} />
              </div>
              <a
                href="#cta"
                className={`mt-6 inline-flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                  p.highlighted
                    ? "bg-yellow text-bg hover:-translate-y-0.5 hover:glow-yellow"
                    : "glass text-text hover:bg-white/5"
                }`}
              >
                {p.cta}
              </a>
              <ul className="mt-6 space-y-3">
                {p.features.map((f: string) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-text-muted">
                    <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-yellow/15 text-yellow shrink-0">
                      <Icon name="check" size={12} strokeWidth={2.5} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
