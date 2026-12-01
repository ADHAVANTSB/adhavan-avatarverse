# Adhavan T S B — 3D Portfolio

A faithful recreation of [Jatin Maithul's 3D portfolio](https://jatinmaithul.netlify.app/), rebuilt and personalised for **Adhavan T S B** — Full Stack Developer working across .NET, Angular, Azure and data engineering.

The original scene, character, camera, lighting, GSAP scroll choreography, custom cursor, preloader and section layouts are preserved. All personal content, project previews, stack icons and contact details are Adhavan's.

## Tech stack

- React 18 + TypeScript + Vite
- Three.js (plain renderer for the character, React Three Fiber for the tech stack)
- `@react-three/drei`, `@react-three/rapier`, `@react-three/postprocessing`
- GSAP + ScrollTrigger + ScrollSmoother + SplitText
- React Fast Marquee, React Icons

## Getting started

```bash
npm install
npm run dev
```

The dev server prints the local URL (usually `http://localhost:5173`).

## Scripts

```bash
npm run dev      # start Vite with --host
npm run build    # tsc -b && vite build
npm run preview  # preview the production build
npm run lint     # eslint .
```

## 3D character

The character is the original encrypted GLB asset from the reference repository:

- `public/models/character.enc`
- decrypted in `src/components/Character/utils/character.ts` with the original password
- Draco decoder in `public/draco/`
- environment map `public/models/char_enviorment.hdr`

The character's likeness and design remain the original artist's work and are reused under the repository's MIT licence. Replacing the model with a different character would require a new rigged GLB and matching animation clips.

## Architecture

```text
src/
  content/        typed portfolio content (profile, projects, experience, stack)
  hooks/          useViewportPresence, useCarousel
  lib/            shared device / reduced-motion helpers
  components/     UI sections and small reusable components
  components/Character/
                  plain Three.js character scene, animation, lighting, cleanup
  components/TechStackCanvas.tsx
                  separate lazy WebGL chunk for the physics sphere scene
```

`TechStack` is only a light section shell. Its Three/Rapier/postprocessing
chunk and second WebGL context are created when the section approaches the
viewport, so the initial page load stays small.

The character scene renders only while it is visible and the tab is active,
caps device pixel ratio on low-power devices, throttles to 30 fps on mobile,
and disposes its renderer, scene resources and timers on unmount.

## Personal content

- `src/content/profile.ts` — name, role, introduction, contact and social links
- `src/content/capabilities.ts` — full-stack and data-engineering focus
- `src/content/experience.ts` — TechStar Group, PALGenie, Sirus, Bhumi Chennai
- `src/content/projects.ts` — six selected projects
- `src/content/stack.ts` — technology icons used by the physics scene
- `public/Adhavan_TSB_Resume.pdf` — downloadable résumé
- `public/images/work/` — original illustrative project previews
- `public/images/stack/` — technology icons used by the physics scene

Only the Aval Speak & Listen project has a verified public repository link. The other project cards intentionally have no invented demo or repository URLs.

## Performance notes

- Self-hosted Geist with `font-display: swap` and a preloaded Latin subset.
- Character model and environment load progressively; the preloader never waits
  indefinitely for the 3D scene.
- Tech stack WebGL scene is deferred, uses a fixed device-pixel-ratio cap, and
  pauses its render loop when offscreen.
- Production caching rules for Netlify live in `public/_headers`.
- Reduced-motion preferences disable decorative loops and long transitions.

## Deployment

```bash
npm run build
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, Azure Static Web Apps, GitHub Pages). Configure a SPA fallback to `index.html`. Keep the `models/`, `draco/`, `fonts/` and `images/` folders at the site root. `public/_headers` provides long-lived caching for hashed bundles, fonts, models and images on Netlify.

## Licence and attribution

MIT Licence. Original project copyright (c) 2026 Rajesh Chityal; character and scene assets originate from the reference repository. See `LICENSE`.
