---
name: School website build
description: Architecture decisions and content sources for the SSPD SVM Inter College website build.
---

# School Website Build

## What was built
Full modern redesign of https://www.shrisurajprasaddagasvmickasganj.com/ using the existing React + Vite + Tailwind + Framer Motion + Wouter stack.

## File layout
- `artifacts/web/src/data/school.ts` — single source of truth for ALL school content (images, faculty, news, notices, programs, etc.)
- `artifacts/web/src/components/layout/` — Header, Footer, Layout wrapper
- `artifacts/web/src/components/sections/` — HeroSlider (Framer Motion + interval), NoticeBar (marquee)
- `artifacts/web/src/pages/` — home, about, programs, faculty, gallery, downloads, contact

## Design decisions
- Colors: Deep navy blue `224 76% 31%` + saffron gold `38 92% 50%` (Vidya Bharati school palette)
- All CSS vars in `src/index.css` replaced from placeholder "red" values
- Hero images and faculty photos link directly to original WordPress-hosted URLs (school's own assets)
- Gallery uses a Framer Motion lightbox with keyboard navigation

**Why:** Original site images are the school's own assets; referencing them avoids copyright issues and keeps the build self-contained without needing a CDN.

## Routing (wouter)
/, /about, /programs, /faculty, /gallery, /downloads, /contact

## Stats data key
Stats array uses `id` field as React key (not `value`) because two entries share the same "50+" value.
