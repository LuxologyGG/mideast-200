# Design tokens

Reference: this site's own pre-Unit-Test-2 version (commit d937b64), the "study space" students used before Unit Test 2. The final build keeps its look and makes the day-by-day walkthrough the center of the site.

## Palette (dark, default)

| Token | Value | Use |
|---|---|---|
| bg | #0b0e13 | page |
| surface | #12161d | panels |
| surface2 | #1b2028 | buttons, emoji tiles |
| line | #272c34 | borders |
| text | #f0f1eb | body |
| muted | #8b929f | secondary text |
| accent | #d8fa75 | the one accent: active day, primary buttons, progress |
| ok / no / warn | #8fe3a6 / #ff977c / #e6b482 | right, wrong, myth-buster and BCE bars |

Light theme keeps the same roles: bg #f5f6f0, surface #ffffff, text #1c2019, accent fill #c9f064 with accent text #557512.

## Type

- Display: Space Grotesk 500, tight tracking (−0.055em on h1).
- Body: DM Sans, 15–16px, line height 1.55.
- Arabic and Persian script: IBM Plex Sans Arabic.

## Shape

Panels 14px, day tiles 13px, buttons 9px, chips 7px, step pills fully round. One border weight (1px), no drop shadows except the floating test bar and search dialog.

## Motion

- Durations: fast 0.18s, base 0.24s, slow 0.42s. Ease [0.2, 0.7, 0.2, 1].
- Spring "pop" (stiffness 320, damping 14) for emoji tiles and win icons; "soft" (260, 24) for cards; nav indicator (350, 35).
- Step and page changes: 12px rise and fade. Progress bars and rings animate to their value.
- Confetti only when something is finished: a class check, a retest, a day, a strong practice exam.
- Everything respects prefers-reduced-motion.

## The memorable thing

The walkthrough: a day tile lights up, the steps fill in one by one, each lesson part pops its emoji in, and finishing a class says "Locked in."
