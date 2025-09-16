export type Project = {
  id: string;
  title: string;
  period: string;
  summary: string;
  tags: string[];
  image?: string;
  link?: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
};

export type CTA = { label: string; href: string; primary?: boolean };

export type PortfolioData = {
  site?: { brand?: string; tagline?: string; title?: string; description?: string; footerYear?: number };
  hero: { eyebrow: string; phrases: string[]; avatar?: string; subline?: string; typeScalePct?: number; sublineScalePct?: number; ctas?: CTA[] };
  about?: { title?: string; paragraphs?: string[] };
  stats?: Array<{ label: string; percent: number | string }>;
  education?: Array<{ period: string; title: string; institution: string; location?: string; skills: string[] }>;
  skills?: Array<{ number: string; title: string; text: string }>;
  social?: { linkedin?: string; github?: string };
  embed?: { enabled?: boolean; url?: string; helperText?: string; helperLinkLabel?: string; helperHref?: string; profileName?: string; profileTitle?: string; profileAvatar?: string };
  projects: Project[];
  experiences: Experience[];
  contact: { email?: string; description?: string; calendly?: string };
};
