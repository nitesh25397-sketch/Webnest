# WebNest Studio

Modern, responsive digital & WordPress agency website built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Black, White & Electric Blue Design System**: High-contrast editorial layout with `#050507`, `#FFFFFF`, and `#0066FF` accents.
- **Complete Sections**: Hero, Capabilities Marquee, About Us (interactive 4-step workflow), Services (hover cards with scope pre-fill), Portfolio (category filtering + Case Study modal), Testimonials, Contact form, and Footer newsletter.
- **Multi-Page Routing**: `/`, `/about`, `/services`, `/work`, `/work/:slug`, `/contact`.
- **SEO & Accessibility**: Semantic landmarks, JSON-LD `ProfessionalService` schema, per-route metadata, keyboard ESC support, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

> On Windows PowerShell systems with restricted script execution, use `npm.cmd install` and `npm.cmd run dev`.

## Production Build

```bash
npm run build
npm run preview
```
