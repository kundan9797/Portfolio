# Findings — Kundan Portfolio

## 1. Reference Video Analysis (`reference.mp4`)
Source: `https://cdn.dribbble.com/userupload/46427696/file/cffee89fe064aafdc89a239e3484a6cd.mp4`

### Layout Structure & Grid
- **Container & Rhythm**: Clean Swiss/editorial single-column canvas (`max-w-[1280px]` centered, generous vertical section padding `96px–144px` on desktop, `64px` on mobile) with an alternating light (`#F7F7F7` / `#FFFFFF`) and dark (`#1E1E1E`) contrast rhythm.
- **Header (`00:01–00:03`)**: 3-zone sticky/top bar:
  - Left: Availability pill with glowing green indicator dot (`#22C55E`).
  - Center: Text links with tiny bracketed item counts (e.g., `Work [03]`, `Skills [04]`, `Experience`).
  - Right: Solid dark pill CTA (`#171717`) with diagonal arrow `↗`.
- **Hero (`00:00–00:03`)**:
  - Oversized full-width uppercase display headline split across two treatments: left half **outlined stroke text** (`-webkit-text-stroke`), right half **solid bold fill**.
  - Centered portrait image overlapping the lower half of the display type with a soft bottom gradient fade into the background.
  - Asymmetric lower row: Left side = Role heading + 2-line intro + pill CTA buttons; Right side = vertical stack of social links with minimal outlined square icons.
- **Selected Work / Projects (`00:05–00:07`, `00:17–00:20`)**:
  - Ghosted oversized background watermark (`PORTFOLIO`) behind foreground `/SELECTED WORK` title.
  - Filter tabs on left (`All`, `Internship`, `Projects`) + `View All Work ↗` pill on right.
  - 2-column responsive card grid with subtle rounded cards, top-left pill badge (`INTERNSHIP` / `PROJECT`), screenshot/mockup preview, concise title, and 2 light-gray metadata pills at bottom.
  - Clicking a project opens a full detail modal/view (`00:17–00:20`) with `← Back` pill, availability badge, category pills, large title with `/Type` suffix, live/GitHub CTAs, metadata specs, and editorial preview.
- **Interactive Accordion (`00:08–00:10`)**:
  - Ghosted background watermark behind `/SKILLS & ABOUT` section header.
  - Full-width `1px` hairline-divided rows (`#E5E5E5`) with large uppercase category titles and `↗` arrows.
  - Expanding/hovering a row inverts it to dark charcoal (`#171717`) with crisp white text, descriptive copy/tags, and `×` close icon.
- **Dark Experience Section (`00:11–00:14`)**:
  - Full-bleed dark `#1E1E1E` surface with subtle `#262626` background watermark `EXPERIENCE`, foreground `/EXPERIENCE` title, and right-aligned summary label.
  - Horizontal hairline-divided (`#2E2E2E`) timeline rows: left = company/institution + role, right = dates/status.
  - Hovering a row highlights it in `#FFFFFF` while dimming sibling rows to `#6E6E6E`, accompanied by a floating preview/summary card.
- **Contact CTA & Footer (`00:15–00:16`, `00:20–00:21`)**:
  - Centered availability pill, oversized uppercase headline (`LET'S WORK TOGETHER` / `GET IN TOUCH`), short subtext, contact form + mailto fallback, social links, and clean hairline-separated footer.

### Typography
- Reference uses a clean geometric grotesque display sans-serif (tight tracking `-0.03em`, uppercase display headers) paired with a crisp grotesque body sans-serif.
- **Closest Free Google Fonts Match**:
  - **Display / Headings**: `Plus Jakarta Sans` (weights 600, 700, 800) or `Space Grotesk` — `Plus Jakarta Sans` matches the geometric proportions, wide `M`/`A`, and clean stroke-outline geometry in the hero (`DYMAS ALFIN` style) remarkably well.
  - **Body / UI**: `Inter` (weights 400, 500, 600) for crisp legibility in descriptions, pills, and forms.
  - **Mono Accents**: `JetBrains Mono` (optional/subtle for `[03]` counts and `/SECTION` prefixes if desired, or `Plus Jakarta Sans` tabular figures).

### Color Palette (Extracted & Mapped to CSS Variables)
- `--bg-primary`: `#F7F7F7` (main canvas)
- `--bg-surface`: `#FFFFFF` (cards, elevated panels)
- `--bg-subtle`: `#EFEFEF` (category pills, subtle hover fills)
- `--bg-dark`: `#1E1E1E` (Experience section & inverted accordion active row)
- `--bg-dark-elevated`: `#262626` (dark watermark / subtle dark card surface)
- `--text-primary`: `#171717` (primary headings, solid hero display, primary buttons)
- `--text-secondary`: `#525252` (body copy, subtitles)
- `--text-muted`: `#737373` (dates, inactive filters, labels)
- `--text-watermark`: `#EAEAEA` (light section giant ghost text)
- `--text-on-dark`: `#FAFAFA` (primary text on `#1E1E1E`)
- `--text-on-dark-muted`: `#A3A3A3` (secondary text on `#1E1E1E`)
- `--border-light`: `#E5E5E5` (light dividers & card borders)
- `--border-dark`: `#2E2E2E` (dark dividers)
- `--accent-status`: `#22C55E` (availability green dot)

### Motion Language
- **Smooth Scroll**: Subtle Lenis smooth scroll (`lerp: 0.1`, disabled automatically when `prefers-reduced-motion: reduce`).
- **Scroll & Reveal Easing**: Custom cubic-bezier `[0.22, 1, 0.36, 1]` (quintic/expo-out feel — snappy start, silky deceleration).
- **Durations**:
  - Micro-interactions (button hover, pill scale, link arrow shift): `200ms–250ms`
  - Card & accordion transitions: `350ms–450ms`
  - Section & hero staggered entrances: `600ms–750ms` with `60ms–80ms` stagger.
- **Hover Signatures**:
  - Diagonal arrow `↗` translates `+2px, -2px` on hover.
  - Project cards gently lift / zoom thumbnail `scale(1.03)` inside `overflow-hidden` frame.
  - Experience list dims non-hovered rows (`opacity: 0.45`) so the hovered row pops.
  - Hero portrait transitions smoothly from grayscale to full tone on hover/reveal.
- **Dark/Light Toggle**: Not present in reference (intentionally uses light editorial canvas + dark Experience contrast block). Per user requirement ("only if the reference supports it"), no theme toggle will be added.

## 2. Constraints & Content Rules
- **Real content only**: Do NOT invent projects, metrics, or testimonials.
- **Clearly marked placeholders** required for:
  - Profile portrait photo
  - Project descriptions, screenshots, live URLs, GitHub URLs (only `InstantProp` and `Short-URL website` at Codexxa Business Solutions are known; any additional project slots or missing details must be clearly marked placeholders)
  - Internship exact date range at Codexxa Business Solutions
  - Email address, GitHub URL, LinkedIn URL, Resume PDF (`/public/resume-placeholder.pdf` or clearly marked link)
- **Single typed data file**: `/src/data/portfolio.ts` (or `/data/portfolio.ts`) holding all copy, sections, links, and placeholders.
