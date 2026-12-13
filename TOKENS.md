# Design tokens

Direction: Iznik tilework at night. The walkthrough from the pre-Unit-Test-2 study space (commit d937b64) stays the center of the site, dressed in the course's own visual world: the eight-point star (khatam) and the star-and-cross lattice of Kashan and Iznik tiles, in turquoise, saffron and cobalt on a deep night blue. No lamps, camels or domes.

## Palette (dark, default)

| Token | Value | Use |
|---|---|---|
| bg | #0c1322 | page, night blue |
| surface / surface2 / surface3 | #121b2d / #19243b / #213050 | panels, tiles, pressed states |
| line / line2 | #24304a / #33436a | borders |
| text | #f3eee4 | body, slip white |
| muted / faint | #98a3bc / #68748f | secondary and tertiary text |
| accent | #3fd0bf | turquoise: primary buttons, active day and step, progress |
| gold | #f3c057 | saffron: finished days, wins, Today, new terms, BCE bars, eyebrow stars |
| cobalt (pattern) | #7fa3ff | the lattice lines, links and info |
| ok / no / warn | #8ee3a2 / #ff7b5f / #ff9f6e | right, wrong (coral), myth-busters |

Light theme is Iznik white slip, not cream: bg #f2f5fa, surface #ffffff, text #13203a, accent #22b8a6 with text accent #0c7166, gold #c98a12.

## Type

- Display and Arabic: Readex Pro (variable, self-hosted via @fontsource-variable), weight 500, h1 tracking −0.035em.
- Body: DM Sans (variable, self-hosted), 15–16px, line height 1.55.
- Labels are sentence case. Eyebrows carry a small saffron eight-point star instead of all caps.

## Motif

- Khatam: two interlaced squares, 16-vertex outline. Brand mark (turquoise outline, saffron core), favicon, the seven day stars in the plan header, the day badges, the win badge.
- Lattice: star-and-cross tile (48px cell) used as a CSS mask, so it takes the theme color. Appears in three places only: the sidebar head, the corner of every page head, and the flashcard face, each fading out.

## Shape

Panels 14px, day tiles 13px, buttons 9px, chips 7px, step pills fully round. One border weight (1px), no drop shadows except the floating test bar and search dialog.

## Motion

- Durations: fast 0.18s, base 0.24s, slow 0.42s. Ease [0.2, 0.7, 0.2, 1].
- Spring "pop" (stiffness 320, damping 14) for emoji tiles and win icons; "soft" (260, 24) for cards; nav indicator (350, 35).
- A finished day turns its header star gold with a 45° turn. The brand star turns on hover.
- Confetti in Iznik colors (turquoise, saffron, cobalt, coral, slip white), squares and circles, only when something is finished.
- Everything respects prefers-reduced-motion.

## The memorable thing

Seven stars across the top of the plan. Each day you finish fills one with saffron.
