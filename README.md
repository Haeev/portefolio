# Portefolio — Loïc Nowakowski

Fondations du portfolio « Fusion » — Next.js 14, next-intl (FR/EN), GSAP, Lenis, React Three Fiber (prêt).

## Stack

- Next.js 14 App Router + TypeScript + Tailwind CSS
- next-intl — routing `/fr` et `/en`, FR par défaut
- Polices Syne (titres) et DM Sans (corps) via `next/font/google`
- GSAP + ScrollTrigger, Lenis (smooth scroll)
- three, @react-three/fiber, @react-three/drei (installés, dossier `components/three/` prêt)
- Tokens design Pencil (Fusion) en CSS variables + thème Tailwind

## Développement

```bash
npm install
npm run dev
```

- FR : http://localhost:3000/fr
- EN : http://localhost:3000/en

## Build

```bash
npm run build
npm run start
```

Compatible Vercel (SSG `/fr` + `/en`, pas de config spéciale requise).

## Structure

```
src/
├── app/[locale]/          # Layout localisé + page d'accueil
├── components/
│   ├── providers/         # SmoothScrollProvider (Lenis + GSAP)
│   ├── sections/          # (vide — sections à venir)
│   ├── ui/                # (vide — primitives à venir)
│   └── three/             # (vide — scènes 3D à venir)
├── i18n/                  # routing + request config next-intl
├── lib/                   # useReducedMotion
└── middleware.ts
messages/
├── fr.json
└── en.json
```

## Phase 2

- Sections de contenu (Hero, Projects, Stack, etc.)
- next-sanity pour le CMS
- Déploiement production Vercel
