<div align="center">

# ADV_Portfolio

### Parichay Patra — Advocate

An editorial professional portfolio built for clear, factual presentation of an advocate's profile, credentials, areas of practice, and contact information.

**Modern Legal Prestige · Under Development — Professional Review Pending**

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-091321?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-132235?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-B99B65?style=flat-square&logo=tailwindcss&logoColor=091321)](https://tailwindcss.com/)

</div>

---

## Contents

- [Overview](#overview)
- [Features](#features)
- [Technology](#technology)
- [Design system](#design-system)
- [Architecture](#architecture)
- [Getting started](#getting-started)
- [Profile customization](#profile-customization)
- [Screenshots](#screenshots)
- [Quality assurance](#quality-assurance)
- [Professional review and privacy](#professional-review-and-privacy)
- [Roadmap](#roadmap)
- [Credits](#credits)

## Overview

ADV_Portfolio is a local review prototype for the professional profile of Parichay Patra, Advocate. It presents client-supplied information in an informational format. The design uses editorial typography, restrained architectural lines, generous spacing, and a navy–ivory–gold palette. It does not present legal advice or invite enquiries through marketing forms or appointment flows.

Professional content, branding, and publication remain subject to client authorization and applicable professional review. The site is currently configured to discourage search indexing.

## Features

- Editorial hero, profile, practice, credentials, contact, and footer sections.
- Responsive layouts for mobile, tablet, laptop, desktop, and wider screens, with a constrained content width.
- Typed, centralized professional information in [`src/config/profile.ts`](src/config/profile.ts).
- Draft biography, academic and Bar Council credentials, and two supplied areas of practice.
- Professional phone and email links, plus chamber address.
- Entry disclaimer acknowledgement, with an accessible footer control to reopen it.
- Provisional PP SVG monogram and SVG app icon.
- Subtle Motion reveals, anchor navigation, and reduced-motion styling.
- Keyboard-focus styling, semantic sections, an active-section navigation indicator, and a responsive mobile menu.
- `noindex` / `nofollow` metadata and a disallow-all `robots.txt` route during review.

## Technology

Versions and ranges below reflect [`package.json`](package.json), not an external deployment.

| Technology                  | Declared version | Role                                      |
| --------------------------- | ---------------- | ----------------------------------------- |
| Next.js                     | `16.4.6`         | App Router, metadata, static prerendering |
| React / React DOM           | `19.3.0`         | Component rendering                       |
| TypeScript                  | `^5`             | Strict typing                             |
| Tailwind CSS                | `4.3.3`          | Styling and responsive utilities          |
| Motion                      | `^14.14.0`       | Section reveal animation                  |
| shadcn                      | `^4.23.1`        | Nova-style component setup and UI tooling |
| Base UI (`@base-ui/react`)  | `^1.9.0`         | Dialog and sheet primitives               |
| Lucide React                | `^1.80.0`        | Interface iconography                     |
| ESLint / eslint-config-next | `^9` / `16.4.6`  | Code linting                              |
| Prettier                    | `^3.10.1`        | Code formatting                           |

## Design system

The implemented visual tokens live in [`src/app/globals.css`](src/app/globals.css).

| Colour         | Hex       | Use                                   |
| -------------- | --------- | ------------------------------------- |
| Deep Navy      | `#091321` | Primary dark surfaces and headings    |
| Secondary Navy | `#132235` | Supporting dark surfaces              |
| Champagne Gold | `#B99B65` | Rules, labels, and restrained accents |
| Warm Ivory     | `#F8F6F0` | Main light background                 |
| Stone          | `#E8E3DA` | Section contrast                      |
| Charcoal       | `#252525` | Body text                             |

Major headings use a local editorial serif stack led by Baskerville, with Georgia as a fallback. Body text uses a system sans-serif stack led by Avenir Next. No external font request is required. Spacing is fluid through `clamp()`-based section padding, a maximum content width of `82rem`, and responsive grid layouts. The PP monogram is provisional branding pending client approval; it is not an official seal or insignia.

## Architecture

```text
ADV_Portfolio/
├── docs/                         # Project design and requirements notes
├── public/                       # Public static assets
├── src/
│   ├── app/
│   │   ├── globals.css           # Design tokens and global styles
│   │   ├── icon.svg              # Provisional PP icon
│   │   ├── layout.tsx            # Root layout and noindex metadata
│   │   ├── page.tsx              # Homepage section composition
│   │   └── robots.ts             # Disallow-all robots route
│   ├── components/
│   │   ├── portfolio/            # Header, hero, profile, practice,
│   │   │                         # credentials, contact, footer, disclaimer
│   │   └── ui/                   # Reusable Base UI / shadcn components
│   ├── config/
│   │   ├── profile.ts            # Typed professional content
│   │   └── site.ts               # Navigation and site metadata text
│   └── lib/                      # Shared utilities
├── components.json               # shadcn component configuration
├── eslint.config.mjs             # ESLint configuration
├── next.config.ts                # Next.js configuration
├── package.json                  # Dependencies and scripts
└── tsconfig.json                 # Strict TypeScript configuration
```

`src/app/page.tsx` composes the existing portfolio sections. `src/components/portfolio/` owns their presentation and interaction; `src/components/ui/` holds reusable controls. The public sections read professional facts from `src/config/profile.ts`. Private publication notes are excluded from Git and public assets.

## Getting started

### Prerequisites

- Node.js and npm compatible with the declared Next.js version.
- Git for cloning the repository.

```bash
git clone https://github.com/Saswata2006/ADV_Portfolio.git
cd ADV_Portfolio
npm ci
npm run dev
```

Open `http://localhost:3000` for local review. The scripts defined in `package.json` are:

```bash
npm run dev      # Next.js development server
npm run lint     # ESLint
npm run build    # Production build
npm run start    # Serve a successful production build
```

Run `npm run start` after a successful build. In an environment where Turbopack cannot bind its CSS loader process to a port, use the existing webpack fallback for a production build:

```bash
npx next build --webpack
npm run start
```

This fallback does not change `next.config.ts`.

## Profile customization

Update identity, biography, education, enrolment, membership, practice areas, contact information, and disclaimer copy in [`src/config/profile.ts`](src/config/profile.ts). The portfolio components consume that typed configuration, so routine professional content changes do not require editing individual sections. Navigation labels and site metadata text are in [`src/config/site.ts`](src/config/site.ts).

Only publish details after client review and applicable professional approval. Do not place confidential source documents or pending verification material in `public/`, client-side code, or committed documentation.

## Screenshots

Screenshots are pending. The repository does not currently contain verified images for the desktop homepage, professional profile, mobile layout, tablet layout, or legal disclaimer. Add reviewed screenshots here after visual verification and publication approval.

## Quality assurance

| Check                   | Current record                                                                                                                                                                            |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ESLint                  | `npm run lint` passed in local development.                                                                                                                                               |
| TypeScript              | `npx tsc --noEmit` passed after the successful build.                                                                                                                                     |
| Production build        | `npx next build --webpack` passed and statically prerendered the app routes.                                                                                                              |
| Default Turbopack build | In the restricted development environment, `npm run build` failed while the CSS loader attempted to bind a port (`Operation not permitted`, OS error 1).                                  |
| Responsive design       | Mobile-first layouts, wrapping, max-width constraints, and scrollable dialogs are implemented. Browser viewport testing remains outstanding.                                              |
| Accessibility           | Semantic landmarks, keyboard focus styles, accessible dialog/sheet primitives, touch targets, and reduced-motion support are implemented. A full accessibility audit remains outstanding. |

No Lighthouse score, CI result, or browser test result is claimed here.

## Professional review and privacy

This is an informational portfolio under professional review. Content and presentation require review against applicable Bar Council of India requirements, including Rule 36, and client authorization before publication. A disclaimer does not itself establish regulatory approval.

The prototype excludes confidential case information and unapproved professional details. Private review records are kept outside the public application and ignored by Git. During development, the root metadata requests `noindex, nofollow`, and [`src/app/robots.ts`](src/app/robots.ts) disallows all crawlers. These controls are not a substitute for keeping an unapproved deployment private.

## Roadmap

- [x] Integrate supplied professional profile and contact information.
- [x] Build editorial, responsive portfolio sections and provisional PP branding.
- [x] Add disclaimer acknowledgement and development indexing restrictions.
- [x] Pass local lint, TypeScript, and webpack production-build checks.
- [ ] Add an approved professional photograph and finalize branding.
- [ ] Complete browser-based responsive, keyboard, accessibility, and production verification.
- [ ] Obtain client authorization and applicable professional review for publication.
- [ ] Obtain deployment approval before making the site public.

## Credits

Developed by **[Saswata Bhuin](https://github.com/Saswata2006)** with AI-assisted development using OpenAI Codex.
