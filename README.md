# Kundan — Personal Portfolio

A production-ready personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis**, modeled after a clean monochromatic Swiss editorial Dribbble motion reference.

## Features
- **Single-File Content Management:** Edit all copy, project entries, experience, social links, and placeholders in [`src/data/portfolio.ts`](src/data/portfolio.ts) without touching UI components.
- **Reference-Matched Visual & Motion System:**
  - Split outlined + solid hero display headline (`Plus Jakarta Sans` + `Inter` + `JetBrains Mono`)
  - Interactive dark-inverting Skills Accordion (`/CAPABILITIES & SKILLS`)
  - Filterable 2-column Selected Work grid with full-screen editorial Project Detail Modal
  - High-contrast dark `#1E1E1E` Experience timeline with sibling dimming on hover
  - Resume download strip + Contact form with `mailto:` fallback
- **Accessibility & Performance:** Semantic landmarks, keyboard focus indicators, ESC-to-close modal, `prefers-reduced-motion` support across CSS + Framer Motion + Lenis, optimized local SVG/image delivery, SEO metadata, Open Graph tags, and custom SVG favicon.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Editing Content & Replacing Placeholders

All personal content and `[PLACEHOLDER]` markers live in:
- [`src/data/portfolio.ts`](src/data/portfolio.ts) — copy, URLs, descriptions, dates, email, GitHub/LinkedIn handles
- [`public/images/`](public/images/) — portrait and project preview images
- [`public/resume-placeholder.pdf`](public/resume-placeholder.pdf) — replace with your actual CV PDF and update `resume.fileUrl` / `hero.secondaryCta.href` in `src/data/portfolio.ts`

## Production Build & Verification

```bash
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Update `meta.siteUrl` in `src/data/portfolio.ts` to match your deployed `.vercel.app` or custom domain, then click **Deploy**.
