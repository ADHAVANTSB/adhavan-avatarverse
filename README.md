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

## Personal content

- `src/components/Landing.tsx` — name, role, company
- `src/components/About.tsx` — introduction and education
- `src/components/WhatIDo.tsx` — full-stack and data-engineering focus
- `src/components/Career.tsx` — TechStar Group, PALGenie, Sirus, Bhumi Chennai
- `src/components/Work.tsx` — six selected projects
- `src/components/Contact.tsx` — email, phone, LinkedIn, GitHub, education
- `public/Adhavan_TSB_Resume.pdf` — downloadable résumé
- `public/images/work/` — original illustrative project previews
- `public/images/stack/` — technology icons used by the physics scene

Only the Aval Speak & Listen project has a verified public repository link. The other project cards intentionally have no invented demo or repository URLs.

## Deployment

```bash
npm run build
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, Azure Static Web Apps, GitHub Pages). Configure a SPA fallback to `index.html`. Keep the `models/`, `draco/` and `images/` folders at the site root.

## Licence and attribution

MIT Licence. Original project copyright (c) 2026 Rajesh Chityal; character and scene assets originate from the reference repository. See `LICENSE`.
