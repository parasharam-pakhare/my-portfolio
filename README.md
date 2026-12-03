# Parasharam S. Pakhare — Portfolio

A responsive, frontend-only developer portfolio built with React, TypeScript and Vite.

## Requirements

- Node.js 18+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Vercel should detect Vite automatically.
4. Use `npm run build` as the build command and `dist` as the output directory.

## Personalize before publishing

Update the files in `src/data/`:

- `personalInfo.ts` — name, role, location and contact/social links.
- `skills.ts` — technical skills.
- `experience.ts` — professional experience.
- `projects.ts` — project descriptions and contributions.
- `achievements.ts` — R&D achievements and awards.

Replace the profile placeholder in `src/components/sections/HeroSection.tsx` with your photo. Put the image in `public/images/` and update the component to use it.

Add your actual resume as `public/resume/Parasharam-Pakhare-Resume.pdf` and update the resume link in `personalInfo.ts`.

Replace placeholder contact and social links before making the website public. Do not publish confidential company screenshots, customer information or internal project data.

## Project structure

```text
public/
  images/
  resume/
src/
  components/
    common/
    layout/
    sections/
  data/
  hooks/
  pages/
  types/
  utils/
  styles/
  App.tsx
  main.tsx
```

This is a static frontend project. The contact section uses a `mailto:` link; no backend or database is included.

## Colour themes

The navbar includes a colour-theme picker with four palettes: Blue (default), Forest, Burgundy, and Teal. A visitor's choice is saved in browser `localStorage` and restored on their next visit. The theme picker works in the desktop and mobile navigation.

## Colour themes and heading animations

The site now opens with **Midnight Neon** by default. Use the palette button in the navbar to switch between:

- Midnight Neon (default)
- Arctic Blue
- Emerald Matrix
- Aurora
- Warm Elegance

The selected theme is saved in local storage. Letter-by-letter heading reveals are used for the hero name, hero role line, intro name, and section titles. These animations respect the visitor's reduced-motion accessibility preference.
