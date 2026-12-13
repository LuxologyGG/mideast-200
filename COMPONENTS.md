# Component sources

| Pattern | Source | License | Adaptation |
|---|---|---|---|
| App shell, sidebar, day tiles, step chips, lesson parts, 5-question check, retest, mini test | This repo, commit d937b64 (Unit 2 day plan) | Own code | Rebuilt on the current content model for all 27 classes; fast-pass mode added for Units 1–2; progress moved to the shared store |
| Active nav indicator, page and step transitions, drag-to-swipe | Motion (https://motion.dev) | MIT | `layoutId`, `AnimatePresence`, `drag="x"` |
| Number ticker on results | Technique from Magic UI NumberTicker (https://magicui.design/docs/components/number-ticker) | MIT | Reimplemented with Motion's `animate()`, no Tailwind |
| Confetti on finishing | canvas-confetti (https://github.com/catdad/canvas-confetti) | ISC | Iznik palette, squares and circles, off for reduced motion |
| Eight-point star (khatam) and star-and-cross lattice | No registry source; drawn from the geometry of Kashan and Iznik tilework | n/a | `src/components/Motif.jsx` and the `--lattice` and `--star-solid` CSS masks |
| Fonts | Readex Pro and DM Sans via @fontsource-variable | OFL-1.1 | Self-hosted, no third-party font requests |
| Flashcard 3D flip | No registry source; designed directly | n/a | Grid-stacked faces so the card grows with the answer |
| Icons | lucide-react | ISC | One family across the site |
| Basemap | Natural Earth via d3-geo (scripts/build-basemap.mjs) | Public domain / ISC | Pre-built paths, pins animate in |
