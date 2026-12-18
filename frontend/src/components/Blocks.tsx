import { Reveal } from "./Reveal";
import { formatINR, termPrice, type PlanId, type Term } from "@/lib/commerce/engine";

export const onboardingSteps = [
  { title: "Choose your path", text: "Select a plan online, or talk to our team for an assisted quote." },
  { title: "Confirm and pay", text: "Review your quote and agreements, then pay online or by verified transfer." },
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

// Plan families. Prices come from the REVIEW price book (proposed, not approved, before tax).
export interface PlanFamily { id: PlanId; name: string; for: string; text: string }
export const planFamilies: PlanFamily[] = [
  { id: "starter", name: "Starter", for: "Independent cafés and restaurants", text: "For cafés, bakeries and restaurants starting with connected guest ordering and operations." },
  { id: "growth", name: "Growth", for: "Growing operations", text: "For busier restaurants and growing operators running more staff roles and brand features." },
  { id: "enterprise", name: "Enterprise", for: "Hotels, chains and groups", text: "For hotels, resorts and restaurant groups with complex or multi-outlet requirements." },
];

export function PlanPrice({ id, months = 12 }: { id: PlanId; months?: Term }) {
  const tp = termPrice(id, months);
  if (!tp) return <p className="plan-price" data-testid={`plan-price-${id}`}>Tailored quotation</p>;
  return (
    <p className="plan-price" data-testid={`plan-price-${id}`}>
      <span className="plan-amount">{formatINR(tp.total)}</span> <span className="plan-per">for {months} months, paid upfront</span>
      <span className="plan-eq">≈ {formatINR(tp.monthlyEquivalent)}/month equivalent · before applicable tax</span>
    </p>
  );
}

export function PlanFamilies() {
  return (
    <div className="plans" data-testid="plan-families">
      {planFamilies.map((p, i) => (
        <Reveal key={p.id} delay={i * 0.08} className="plan" >
          <p className="plan-for">{p.for}</p>
          <h3 className="plan-name">{p.name}</h3>
          <p className="plan-text">{p.text}</p>
          <PlanPrice id={p.id} />
        </Reveal>
      ))}
    </div>
  );
}
