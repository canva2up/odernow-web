import type { Faq } from "./faq";

// What each kind of business prepares, and the questions that business type actually asks.
export const solutionDepth: Record<string, { prepare: string[]; faqs: Faq[] }> = {
  restaurants: {
    prepare: ["Menu with courses, variants and modifiers", "Table names and floor sections", "Roles for floor staff, kitchen and managers", "How you settle bills with guests today"],
    faqs: [
      { topic: "staff", q: "Can staff still take orders at the table?", a: "Yes. Staff-assisted ordering works alongside QR ordering, and both land on the same ticket and running bill." },
      { topic: "pos", q: "Does OderNow replace my POS?", a: "It isn't presented as a complete POS replacement. We look at what your current system does during consultation and tell you where OderNow fits." },
      { topic: "courses", q: "Can the kitchen see courses separately?", a: "Tickets can be grouped by course on the kitchen display, so mains aren't started with starters." },
    ],
  },
  "cafes-bakeries": {
    prepare: ["Drinks and bakes with sizes and add-ons", "A clear pickup point", "Your realistic preparation time at the morning peak"],
    faqs: [
      { topic: "pickup", q: "Can regulars order ahead for pickup?", a: "Yes, where pickup is configured for your outlet. Guests see when the order is ready." },
      { topic: "mods", q: "Can I offer milk and syrup options?", a: "Yes. Modifiers handle optional choices, and each can carry its own price." },
      { topic: "peak", q: "How do I stop the counter getting swamped at peak?", a: "Use a single pickup point, honest preparation times and, if needed, mark slow items unavailable for pickup at peak. Our pickup guide covers this." },
    ],
  },
  "quick-service": {
    prepare: ["Your counter and station layout", "Which items each station prepares", "How guests know their order is ready"],
    faqs: [
      { topic: "speed", q: "How much faster will service be?", a: "We don't publish throughput figures. The aim is fewer re-keyed orders and a clear ready signal; what that means for your counter depends on your setup." },
      { topic: "stations", q: "Can orders be split by station?", a: "Yes. Items can be routed to the stations that prepare them on the kitchen display." },
      { topic: "courts", q: "Does it work in a food court?", a: "Each outlet runs in its own scope, so food court units can each take their own orders. Shared food court payment isn't offered." },
    ],
  },
  "cloud-kitchens": {
    prepare: ["Each brand's menu and storefront identity", "Pickup and delivery arrangements you operate", "Which aggregators you use today, if any"],
    faqs: [
      { topic: "aggregators", q: "Does OderNow connect to food delivery marketplaces?", a: "No marketplace integration is offered. OderNow focuses on your own direct channel, next to whatever marketplaces you already use." },
      { topic: "delivery", q: "Do you provide delivery riders?", a: "No. Delivery is your own operation, configured per outlet." },
      { topic: "brands", q: "Can I run several brands from one kitchen?", a: "Brand storefronts and their menus are set up during configuration; how many your plan covers is confirmed in your quote." },
    ],
  },
  hotels: {
    prepare: ["Room-service and restaurant menus", "Which rooms, areas or outlets take orders", "Who handles room-service orders and delivery to rooms"],
    faqs: [
      { topic: "pms", q: "Does OderNow connect to my hotel PMS?", a: "No PMS or room-charge integration is offered. Room-linked ordering is configured on its own, and settlement follows your existing process." },
      { topic: "outlets", q: "Can the restaurant and bar be separate?", a: "Yes. Each outlet runs in its own scope, with owner reporting across them." },
      { topic: "guests", q: "Do hotel guests need an app?", a: "No. Guests order in the mobile browser." },
    ],
  },
  "multi-outlet": {
    prepare: ["A list of outlets and how each one differs", "Staff who move between locations", "A rollout order: which outlet goes first"],
    faqs: [
      { topic: "quote", q: "How are additional outlets priced?", a: "Proposed plans are based on one outlet. Additional outlets are configured and quoted for your scope." },
      { topic: "rollout", q: "Can we roll out one outlet at a time?", a: "Yes, and we recommend it: start with one outlet, settle the workflow, then add the next." },
      { topic: "access", q: "Can a manager see only their own outlet?", a: "Yes. Access is scoped per outlet; owners can be given the combined view." },
    ],
  },
  "takeaway-delivery": {
    prepare: ["Pickup and delivery modes for each outlet", "Your own delivery arrangements, zones and times", "How guests are told an order is ready"],
    faqs: [
      { topic: "tracking", q: "Can guests track a driver live?", a: "No live driver tracking is offered. Guests see order status from received to ready." },
      { topic: "zones", q: "Can I set delivery zones and fees?", a: "Delivery details are merchant-configured where confirmed for your outlet. We go through what's supported during onboarding." },
      { topic: "fleet", q: "Do you provide couriers?", a: "No. OderNow doesn't run a courier network; delivery is your own operation." },
    ],
  },
};
