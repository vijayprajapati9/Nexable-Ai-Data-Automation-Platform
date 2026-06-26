// Type definitions for pricing data
export type CurrencyCode = "USD" | "INR" | "EUR";
export type PlanName = "Starter" | "Pro" | "Enterprise";

export interface Currency {
  code: CurrencyCode;
  symbol: string;
}

export interface PricingMatrix {
  [key: string]: {
    [key in PlanName]: number;
  };
}

export interface Plan {
  name: PlanName;
  tagline: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

// Currency configurations
export const currencies: Currency[] = [
  { code: "USD", symbol: "$" },
  { code: "INR", symbol: "₹" },
  { code: "EUR", symbol: "€" },
];

// Pricing matrix with base rates per plan and currency
export const pricingMatrix: PricingMatrix = {
  USD: { Starter: 19, Pro: 49, Enterprise: 149 },
  INR: { Starter: 1499, Pro: 3999, Enterprise: 11999 },
  EUR: { Starter: 17, Pro: 45, Enterprise: 139 },
};

// Plan configurations
export const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "For individuals getting started.",
    features: ["5 workflows", "1,000 tasks / mo", "Community support", "Basic integrations"],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Pro",
    tagline: "For growing teams shipping fast.",
    features: ["Unlimited workflows", "50,000 tasks / mo", "Priority support", "All integrations", "AI Agents"],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    tagline: "For organizations at scale.",
    features: ["Custom volumes", "Dedicated CSM", "SAML SSO & SCIM", "Audit logs", "Private deployment"],
    cta: "Contact sales",
    highlighted: false,
  },
];
