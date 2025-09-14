export type SpectrumVProduct = {
  slug: string;
  title: string;
  price?: string;
  tag?: "EXCLUSIVE" | "VALUE" | "NICHE" | "BEST SELLER" | string;
  summary: string;
  includes?: string[];
  outcomes?: string[];
  process?: string[];
};

export const spectrumVProducts: SpectrumVProduct[] = [
  {
    slug: "idea-validation-service",
    title: "Idea Validation Service",
    price: "$900.00",
    tag: "EXCLUSIVE",
    summary: "Validate core assumptions with structured discovery, user signals, and lean experiments.",
    includes: [
      "Problem framing workshop",
      "Assumption mapping",
      "Signal collection plan",
      "Validation brief",
    ],
    outcomes: [
      "Clarity on viability and risks",
      "Prioritized next steps",
      "Evidence-backed decision",
    ],
    process: ["Kickoff", "Research & signals", "Synthesis", "Review"],
  },
  {
    slug: "innovation-workshop-package",
    title: "Innovation Workshop Package",
    price: "$1500.00",
    tag: "VALUE",
    summary: "Facilitated sessions to align goals, explore opportunities, and shape a delivery plan.",
    includes: ["Discovery session", "Opportunity framing", "Roadmap sketch", "Debrief report"],
    outcomes: ["Aligned goals", "Prioritized bets", "Initial delivery plan"],
    process: ["Prep", "Workshop", "Synthesis", "Plan"],
  },
  {
    slug: "client-relations-workshop",
    title: "Client Relations Workshop",
    price: "$640.00",
    tag: "NICHE",
    summary: "Train teams on effective client communications and feedback loops.",
    includes: ["Communication patterns", "Escalation ladder", "Feedback loops", "Templates"],
    outcomes: ["Fewer escalations", "Better satisfaction", "Clearer expectations"],
    process: ["Assess", "Train", "Practice", "Review"],
  },
  {
    slug: "business-analyst",
    title: "Business Analyst",
    price: "$25.00",
    tag: "BEST SELLER",
    summary: "On-demand analysis to capture requirements, processes, and KPIs.",
    includes: ["Requirements capture", "Process mapping", "KPI definition"],
    outcomes: ["Clear specs", "Reduced rework", "Better measurement"],
    process: ["Intake", "Elicit", "Draft", "Review"],
  },
  {
    slug: "mvp-roadmap-sprint",
    title: "MVP Roadmap Sprint",
    price: "$2200.00",
    tag: "VALUE",
    summary: "Define MVP scope, cut risk, and map a 4–6 week path.",
    includes: ["Scope workshop", "Risk mapping", "MVP plan", "Resourcing"],
    outcomes: ["Lean scope", "Fewer unknowns", "Delivery clarity"],
    process: ["Align", "Scope", "Plan", "Kickoff"],
  },
  {
    slug: "go-to-market-kit",
    title: "Go-to-Market Kit",
    price: "$1800.00",
    tag: "EXCLUSIVE",
    summary: "Positioning, ICP, and a practical launch motion for early traction.",
    includes: ["Positioning", "ICP & channels", "Messaging", "Launch plan"],
    outcomes: ["Clear story", "Channel focus", "Actionable plan"],
    process: ["Research", "Draft", "Align", "Finalize"],
  },
];
