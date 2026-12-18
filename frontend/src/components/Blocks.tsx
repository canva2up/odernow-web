import { Reveal } from "./Reveal";

export const onboardingSteps = [
  { title: "Explore the platform", text: "Browse products and solutions to see what fits your business." },
  { title: "Discuss requirements", text: "Share your outlets, ordering modes, hardware and team with us." },
  { title: "Configure the business", text: "We help set up menus, storefronts, outlets, roles and QR codes." },
  { title: "Prepare staff and operations", text: "Your team learns the workflows; printers and devices are reviewed." },
  { title: "Begin serving guests", text: "You go live only after readiness is confirmed and approved." },
];

export function OnboardingSteps() {
  return (
    <ol className="steps" data-testid="onboarding-steps">
      {onboardingSteps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.08} className="step">
          <span className="step-num">{i + 1}</span>
          <h3 className="h4">{s.title}</h3>
          <p>{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export const trustPrinciples = [
  { title: "Controlled access", text: "Owners decide who can see and do what. Staff roles are scoped to the areas they need." },
  { title: "Merchant and outlet boundaries", text: "Each merchant's data stays with that merchant, and outlet access is scoped per outlet." },
  { title: "Reliable workflows", text: "Orders move through clear states so nothing depends on memory during a busy service." },
  { title: "Transparent availability", text: "We mark what is illustrative, configured or planned, and confirm availability before you commit." },
  { title: "Responsible information handling", text: "We collect what operations need and treat guest and merchant information with care." },
  { title: "Assisted support", text: "Onboarding and support are handled by people who understand hospitality." },
];

export function TrustList() {
  return (
    <ol className="trust-list" data-testid="trust-principles">
      {trustPrinciples.map((p, i) => (
        <Reveal as="li" key={p.title} delay={(i % 2) * 0.08} className="trust-item">
          <span className="trust-num">{String(i + 1).padStart(2, "0")}</span>
          <div><h3 className="h4">{p.title}</h3><p>{p.text}</p></div>
        </Reveal>
      ))}
    </ol>
  );
}

// Recorded plan families. No entitlements or prices until the approved price book exists.
export interface PlanFamily { id: string; name: string; for: string; text: string; price: null | { amount: number; currency: "INR" | "AED"; period: string } }
export const planFamilies: PlanFamily[] = [
  { id: "starter", name: "Starter", for: "Single-outlet businesses", text: "For cafés, bakeries and restaurants starting with connected guest ordering and operations.", price: null },
  { id: "growth", name: "Growth", for: "Growing operations", text: "For businesses running busier service, more staff roles or more than one outlet.", price: null },
  { id: "enterprise", name: "Enterprise", for: "Groups and hotels", text: "For restaurant groups, hotels and resorts with multi-outlet and configured requirements.", price: null },
];

export function PlanFamilies() {
  return (
    <div className="plans" data-testid="plan-families">
      {planFamilies.map((p, i) => (
        <Reveal key={p.id} delay={i * 0.08} className="plan" >
          <p className="plan-for">{p.for}</p>
          <h3 className="plan-name">{p.name}</h3>
          <p className="plan-text">{p.text}</p>
          <p className="plan-price" data-testid={`plan-price-${p.id}`}>{p.price ? `${p.price.currency} ${p.price.amount}` : "Pricing on request"}</p>
        </Reveal>
      ))}
    </div>
  );
}
