# Project Constitution (`gemini.md`)

## 1. Identity & Project Scope
- **Project**: Personal Portfolio Website for **Kundan**
- **Location**: `C:\Users\kunda\.gemini\antigravity\scratch\kundan-portfolio`
- **Stack**: Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lenis (respecting `prefers-reduced-motion`), Vercel deployment target.

## 2. Data Schema (`src/data/portfolio.ts`)
All user-editable text, links, and placeholders live exclusively in a single typed file:

```ts
export interface PortfolioData {
  meta: {
    siteTitle: string;
    siteDescription: string;
    ogImage: string;
    availabilityText: string;
    isAvailable: boolean;
  };
  hero: {
    displayLeft: string;       // Outlined giant display text
    displayRight: string;      // Solid giant display text
    name: string;
    role: string;
    intro: string;
    portraitSrc: string;       // Placeholder until user provides photo
    portraitAlt: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string; isDownload?: boolean };
  };
  about: {
    sectionLabel: string;
    watermark: string;
    bio: string;
    location: string;
    languages: Array<{ name: string; level: string }>;
    interests: string[];
    education: {
      degree: string;
      institution: string;
      location: string;
      status: string;
      cgpa: string;
    };
    skillCategories: Array<{
      id: string;
      title: string;
      summary: string;
      skills: string[];
    }>;
  };
  projects: Array<{
    id: string;
    title: string;
    category: "Internship" | "Project";
    shortDescription: string;
    fullDescription: string;
    techStack: string[];
    imageSrc: string;
    imageAlt: string;
    liveUrl: string;
    githubUrl: string;
    role: string;
    timeline: string;
    isPlaceholder?: boolean;
  }>;
  experience: {
    sectionLabel: string;
    watermark: string;
    summaryBadge: string;
    items: Array<{
      id: string;
      organization: string;
      role: string;
      period: string;
      location: string;
      highlights: string[];
      relatedProjectIds?: string[];
    }>;
  };
  resume: {
    sectionLabel: string;
    title: string;
    description: string;
    fileUrl: string;
    fileName: string;
    lastUpdated: string;
  };
  contact: {
    availabilityText: string;
    headline: string;
    subtext: string;
    email: string;
    socials: Array<{
      name: string;
      href: string;
      handle: string;
      isPlaceholder?: boolean;
    }>;
  };
  footer: {
    copyrightName: string;
    locationNote: string;
  };
}
```

## 3. Behavioral Rules
1. **No Invented Facts**: Never fabricate projects, metrics, testimonials, grades, or dates. Anything not provided by the user must be visibly marked as a `[PLACEHOLDER: ...]`.
2. **Protocol 0 Gate**: Do not write application code (`src/`, `app/`, `tools/`) until the Design Spec & Blueprint are approved by the user.
3. **Single Source of Truth**: Components must consume `/data/portfolio.ts` (or `src/data/portfolio.ts`) via typed imports—no hardcoded personal copy inside JSX components.
4. **Accessibility & Motion Safety**:
   - All motion components must respect `useReducedMotion()` / `@media (prefers-reduced-motion: reduce)`.
   - Keyboard navigation (`focus-visible`), semantic landmarks (`header`, `main`, `section`, `footer`), ESC-to-close and focus management on project detail modal, WCAG AA contrast on both light (`#F7F7F7`) and dark (`#1E1E1E`) surfaces.
5. **Reference Fidelity**:
   - No dark/light mode toggle (reference does not use one).
   - Match the exact editorial layout, outlined+solid hero typography, `/SECTION` + watermark headers, interactive accordion, dark experience contrast section, and project detail modal.

## 4. Architectural Invariants
- Next.js App Router with static/SSR compatibility for Vercel (`next/image` configured cleanly, SEO metadata + OpenGraph + favicon in `app/`).
- Responsive breakpoints verified at `375px` (mobile), `768px` (tablet), and `1440px` (desktop).
- Target Lighthouse 90+ across Performance, Accessibility, Best Practices, and SEO.
