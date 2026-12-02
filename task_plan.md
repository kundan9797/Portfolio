# Task Plan (Blueprint) — Kundan Portfolio

## Phase 0: Initialization & Design Spec
- [x] Download and study Dribbble motion reference video frame-by-frame (`reference.mp4`)
- [x] Initialize Project Memory (`task_plan.md`, `findings.md`, `progress.md`, `gemini.md`)
- [x] Present Design Spec (palette, Google Fonts, motion rules, section list) & Blueprint to user
- [x] Obtain user approval before writing application code

## Phase 1: Project Setup & Core Foundation
- [x] Scaffold Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lenis in `kundan-portfolio`
- [x] Configure CSS variables for exact color palette, Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), and `prefers-reduced-motion` rules
- [x] Create typed `src/data/portfolio.ts` with Kundan's real bio and clearly marked placeholders
- [x] Configure SEO metadata, Open Graph tags, and SVG favicon (`src/app/icon.svg`)

## Phase 2: Section-by-Section Build & Visual Verification
- [x] Build Header + Hero section (`Navbar.tsx`, `Hero.tsx`)
- [x] Build About & Skills section (`AboutSection.tsx` with GHRCEM Pune education, CGPA 8.8/10, and dark-inverting Skills accordion)
- [x] Build Projects section (`ProjectsSection.tsx`, `ProjectModal.tsx`)
- [x] Build Experience section (`ExperienceSection.tsx` on `#1E1E1E` surface with sibling dimming)
- [x] Build Resume + Contact + Footer sections (`ResumeAndContact.tsx`, `Footer.tsx`)

## Phase 3: Verification, Responsive Testing & Documentation
- [x] Verify `npm run lint`, `npx tsc --noEmit`, and `npm run build` cleanly
- [x] Verify live server in browser at `1440px`, `768px`, and `375px` (fixed 768px header wrapping and hero overlap, then re-verified)
- [x] Write `README.md` covering setup, editing `src/data/portfolio.ts`, and Vercel deployment
