export type Project = {
  id: string;
  title: string;
  period: string;
  summary: string;
  tags: string[];
  image: string; // public path
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  location?: string;
  period: string;
  bullets: string[];
};

export const projects: Project[] = [
  {
    id: "povspectrum",
    title: "POVSPECTRUM",
    period: "2019 — Present",
    summary:
      "Founded a non‑profit startup supporting individuals with ASD and other taboo conditions—driving community engagement and social impact.",
    tags: ["Social Impact", "Non‑profit", "Startup"],
    image: "/ay/povspectrum.svg",
  },
  {
    id: "microfest",
    title: "Project22 | MicroFest",
    period: "2018 — Present",
    summary:
      "A human development initiative creating real value via a decentralized shared business model—using a 3‑day music festival as a springboard.",
    tags: ["Business Model Innovation", "Decentralization", "Brand Strategy"],
    image: "/ay/microfest.svg",
  },
  {
    id: "cypad-mis",
    title: "HCL/HCC | CYPAD MIS",
    period: "2015 — 2016",
    summary:
      "Managed implementation of an $800k bespoke MIS to manage meals and kitchens across 400+ schools in Hertfordshire County.",
    tags: ["Project Management", "Public Sector", "MIS"],
    image: "/ay/cypad.svg",
  },
];

export const experiences: Experience[] = [
  {
    id: "clustox",
    company: "Clustox",
    role: "Product Manager",
    location: "Lahore, PK",
    period: "Jun 2023 — Present",
    bullets: [
      "Orchestrated product workshops for startups—driving focused discovery and design.",
      "Crafted user stories and sprint plans; optimized impact, effort, and cost estimation.",
    ],
  },
  {
    id: "payactiv",
    company: "Payactiv",
    role: "Product Manager",
    location: "Islamabad, PK",
    period: "Nov 2021 — May 2023",
    bullets: [
      "Led lifecycle processes from market research to launch.",
      "Managed competitive analysis, positioning, roadmap development, and planning.",
    ],
  },
];
