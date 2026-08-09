# Vasikaran A — Portfolio

A production-ready personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and GSAP.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx        Root layout + SEO metadata
  page.tsx           Assembles all sections in order
  globals.css         Design tokens, base styles, reduced-motion handling
components/
  Navigation.tsx      Fixed nav + accessible mobile drawer
  Hero.tsx            Full-viewport editorial hero + GSAP entrance animation
  About.tsx
  Skills.tsx
  Projects.tsx
  Experience.tsx
  Education.tsx
  Contact.tsx          Working mailto link + clearly-labeled unconnected form
  Footer.tsx
  Reveal.tsx           Scroll-triggered reveal wrapper (IntersectionObserver + GSAP)
lib/
  data.ts              All portfolio content, separated from presentation
public/
  vasikaran-portrait.png   Hero/about portrait supplied by the user
```

## Notes & placeholders still to fill in

- **Live demo links** for both projects are placeholders — add real deployment URLs in `lib/data.ts` (`projects[].live`) and update `Projects.tsx` once available.
- **Open Graph / Twitter image** is a placeholder (`[OPEN_GRAPH_IMAGE_PLACEHOLDER]`) in `app/layout.tsx` — replace with a real social preview image URL.
- **Canonical / portfolio domain** is a placeholder (`[PORTFOLIO_URL_PLACEHOLDER]`) in `lib/data.ts` (`seo.url`) — replace once the site is deployed.
- **Contact form** has no backend or email service wired up (intentionally, per spec). To make it functional, connect it to a service such as Resend, Formspree, or a custom API route, then update `handleSubmit` in `components/Contact.tsx`.
- **Certifications / Achievements** section was omitted entirely, since no real data was supplied. Add a new section + data if/when available.

## Design system

- Colors: `#000000`, `#0A0A0A`, `#EFEEE9`, `#FFFFFF`, `#A3A3A3`, `rgba(255,255,255,0.15)` — strict monochrome, no accent color.
- Type: Helvetica Neue stack, light/regular weights, tight tracking, large editorial display sizes via `clamp()`.
- Motion: GSAP for the hero entrance sequence and scroll-triggered reveals; everything collapses to instant transitions under `prefers-reduced-motion: reduce`.
