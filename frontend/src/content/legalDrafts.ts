// Commercial policy TEMPLATES for review. Structure only: headings name what the approved text must cover.
// No clause, right or obligation is written here. Approved text comes from Central's legal-review process.
// These pages are excluded from the public build.
export interface LegalDraft {
  slug: string;
  title: string;
  purpose: string;
  audience: string;
  outline: string[];
  related: string[];
}

export const draftMeta = { version: "Template 0.1", effective: "Not set. Set when approved text is published", status: "Awaiting approved text", owner: "Central legal review" };

export const legalDrafts: LegalDraft[] = [
  {
    slug: "merchant-service-agreement",
    title: "Merchant Service Agreement",
    purpose: "The main agreement between OderNow and a merchant business that subscribes to the platform.",
    audience: "Merchant businesses (owners and authorised signatories)",
    outline: ["Parties and definitions", "Service scope and plan entitlements", "Service period and activation", "Merchant responsibilities, including guest-facing terms", "Fees, payment and tax", "Data, confidentiality and processing", "Availability, support and changes to the service", "Suspension and termination", "Liability", "Governing law, disputes and notices"],
    related: ["subscription-terms", "data-processing-addendum", "acceptable-use"],
  },
  {
    slug: "subscription-terms",
    title: "Subscription, Renewal and Cancellation Terms",
    purpose: "How an upfront software term is bought, activated, renewed, cancelled and refunded.",
    audience: "Merchants buying through self-service checkout or an assisted quote",
    outline: ["Plans, terms and upfront payment", "Quotes, validity and price changes", "Offers and eligibility", "Payment verification and activation", "Renewal quotes and notice", "Upgrades, downgrades and additional outlets", "Cancellation", "Refunds and disputes", "Optional one-off services"],
    related: ["merchant-service-agreement"],
  },
  {
    slug: "guest-ordering-privacy",
    title: "Guest Ordering Privacy Notice",
    purpose: "How information from guests who order through a merchant's storefront is handled, and who is responsible for it.",
    audience: "Guests ordering from a merchant on OderNow",
    outline: ["Who is responsible for guest information", "Information collected when ordering", "Why it is used", "Sharing with the merchant and service providers", "Retention", "Guest rights and how to exercise them", "Contact and grievances"],
    related: ["guest-ordering-terms", "data-processing-addendum"],
  },
  {
    slug: "guest-ordering-terms",
    title: "Guest Ordering Terms",
    purpose: "The terms a guest sees when ordering, kept separate from the privacy notice.",
    audience: "Guests ordering from a merchant on OderNow",
    outline: ["The merchant is the seller", "Menus, prices and availability", "Placing and changing an order", "Payment to the merchant", "Fulfilment: dine-in, pickup, delivery and room service", "Order and food issues, and who to contact", "Platform role and limits"],
    related: ["guest-ordering-privacy", "acceptable-use"],
  },
  {
    slug: "data-processing-addendum",
    title: "Data Processing Addendum",
    purpose: "How OderNow processes personal information on a merchant's behalf, where that applies.",
    audience: "Merchants, as part of the Merchant Service Agreement",
    outline: ["Roles of the parties", "Scope and purpose of processing", "Merchant instructions", "Confidentiality and security measures", "Sub-processors", "Assistance with rights requests", "Incident notification", "Return and deletion at the end of service"],
    related: ["merchant-service-agreement", "guest-ordering-privacy"],
  },
  {
    slug: "acceptable-use",
    title: "Acceptable Use Policy",
    purpose: "What merchants and their staff may and may not do with storefronts and the workspace.",
    audience: "Merchants, their staff and guests",
    outline: ["Permitted use", "Prohibited content and listings", "Security and access misuse", "Reporting misuse", "How we respond"],
    related: ["merchant-service-agreement", "guest-ordering-terms"],
  },
];

export const getDraft = (slug: string) => legalDrafts.find((d) => d.slug === slug);
export const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
