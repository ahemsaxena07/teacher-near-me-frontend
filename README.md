# Neighbourhood Teacher Finder — Early Access Landing Page

A landing page for a mobile app that helps learners find teachers in their neighbourhood and send a contact request. Teachers create a profile to be discovered by nearby learners. This repository contains the single-page marketing and early-access sign-up site for the app (iOS & Android, coming soon).

> Free during early access. No payments are handled in the app.

## Overview

The site is a single React component (`App`) that presents the product, explains how it works, and funnels visitors into two Google Forms: one for learners and one for teachers.

### Page sections

1. **Navbar** — sticky, translucent, with a mobile drawer (How it works, For teachers, FAQ, Join).
2. **Hero** — headline, animated isometric neighbourhood on a curved Earth horizon, "Coming soon" App Store / Google Play badges, and an interactive phone mockup with subject pins (Piano, Physics, Guitar, Vocals).
3. **How it works** — four steps on a pixel-art countryside diorama: create your profile, find teachers nearby, send a request, connect once accepted.
4. **For learners / For teachers** — pill switcher with two expandable cards, each linking to its sign-up form.
5. **Early access callout** — pixel skyline with floating hearts and speech bubbles; "Join as Learner" and "Join as Teacher" buttons.
6. **FAQ** — iPad-style split view with a topic sidebar and a 10-question accordion.
7. **Footer** — illustrated bay horizon, final call to action, contact and social links.

## Tech stack

- [React](https://react.dev/) (hooks: `useState`, `useEffect`, `useRef`)
- [Framer Motion](https://www.framer.com/motion/) for animation, including `useReducedMotion` support
- [Tailwind CSS](https://tailwindcss.com/) for styling (utility classes and arbitrary values)
- [lucide-react](https://lucide.dev/) for icons
- Google Fonts: **Manrope** (body) and **Playfair Display** (editorial headings), loaded at runtime in a `useEffect`

All illustrations (logo, isometric buildings, map, skyline, bridge, etc.) are inline SVG — no image assets are required.

## Getting started

The component is a standalone `.tsx` file (`attach_learner_and_teacher_form_links.tsx`) with a default export. Drop it into any React + Tailwind project.

### 1. Create a project (example with Vite)

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
```

### 2. Install dependencies

```bash
npm install framer-motion lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Configure Tailwind's `content` to include your source files, e.g. `./index.html` and `./src/**/*.{js,ts,jsx,tsx}`, and add the Tailwind directives to your global CSS:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 3. Add the component

Copy `attach_learner_and_teacher_form_links.tsx` into `src/` and render it:

```tsx
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './attach_learner_and_teacher_form_links';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### 4. Run

```bash
npm run dev
```

## Configuration

### Sign-up form links

Learner and teacher Google Form URLs appear in several places (learner card, teacher card, early-access section, and footer). Search the file for `docs.google.com/forms` and update every occurrence if the forms change.

| Role    | Used in                                   |
| ------- | ----------------------------------------- |
| Learner | For learners card, Early Access, Footer   |
| Teacher | For teachers card, Early Access, Footer   |

The `handleFormLinkClick` helper intercepts clicks on links whose `href` is empty or starts with `[` (placeholder values) and shows a preview modal instead of navigating. Real URLs open normally in a new tab.

### Contact and social links

The FAQ sidebar and footer contain a contact email, and the footer has Instagram and X (Twitter) links. Update these to your own details.

### Content

Editable data arrays near the top of `App`:

- `steps` — "How it works" cards
- `learnerBenefits` / `teacherBenefits` — benefit lists on the role cards
- `faqs` — FAQ entries (`topic`, `question`, `answer`); the sidebar topic list in the FAQ section is hard-coded and should be updated if you add a new topic

## Design system

| Token        | Value                 |
| ------------ | --------------------- |
| Primary      | `#070F2B` (deep navy) |
| Surface      | `#FFFFFF`             |
| Footer warm  | `#FBF4E4`             |
| Body font    | Manrope               |
| Display font | Playfair Display      |

The hero and main UI stick to navy and white (using opacity variants of the primary colour), with warm accents reserved for lit windows, the phone-pocket glow, and the illustrated footer.

## Accessibility

- Respects `prefers-reduced-motion` via Framer Motion's `useReducedMotion`; animations are disabled or simplified.
- Decorative SVGs are marked `aria-hidden`.
- Interactive elements have visible focus rings and ARIA attributes (`aria-expanded`, `aria-pressed`, `aria-label`).
- Role cards are keyboard operable (Enter / Space).

## Notes on early access

- Teachers are not verified as a guarantee; learners are advised to check experience and references and take a trial.
- Under-18 learners should have a parent or guardian create the account, send requests, and stay involved.
- Fees and timings are agreed directly between learner and teacher.
- Phone numbers are shared only after a teacher accepts a request.

## Project structure

```
.
├── attach_learner_and_teacher_form_links.tsx   # Entire landing page (default export: App)
└── README.md
```

Internal components in the file: the brand logo component, `IsoArchitecturalStructure`, `IsoTree`, `EarthCityscapeHeroBg`, `MobileAppShowcase`, `SpotlightCard`, and the main `App`.

## Deployment

Build with your bundler (`npm run build` for Vite) and deploy the output to any static host such as Vercel, Netlify, Cloudflare Pages, or GitHub Pages.
