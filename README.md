# Everpure Water Solutions — Landing Page

Cinematic premium landing page for Everpure Water Solutions LLP.
Built with React 19, Vite 7, Tailwind v4, Framer Motion, GSAP, Lenis,
React Three Fiber, and wouter.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Then open :(https://everpure-water-solutions-llpin.vercel.app/)

You can also use `pnpm install && pnpm dev` or `yarn && yarn dev`.

## Build for production

```bash
npm run build
npm run preview
```

The production bundle is emitted to `dist/`.

## Project layout

- `src/components/sections/` — Hero, Mission, Problems, Solutions, PureScience,
  Products, CapShot, B2B, Franchise, Zytonic, MarketOpportunity
- `src/components/layout/` — Navbar, Footer
- `src/components/ui/` — shadcn-style primitives
- `src/assets/` — bottle photos and the EWS logo (backgrounds already removed)
- `src/index.css` — Tailwind v4 theme tokens + global styles

## Notes

- The hero bottle lineup is cursor-controlled via mouse parallax (rotateX /
  rotateY + translate). Touch devices skip the parallax for performance.
- All bottle images are bundled — no remote asset fetches at runtime.
- The original Replit-only build plugins (`@replit/vite-plugin-*`) and the
  workspace alias (`@assets`) have been removed for portability.
