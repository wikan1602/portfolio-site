# Design

Direction for wikan-ai.my.id. Update this file when a decision changes.

Dials: ENERGY 3 / RHYTHM 3 / MOTION 2

## Idea

A noisy signal goes in, a clean one comes out. That is the first step of the pulse-sensor project that won in 2025, and it is also what an automation or data project does for a client. The hero shows it working instead of describing it.

## Decisions

| Decision | Reason |
|---|---|
| Surgical green (`--field`) for the hero, navigation and footer | Operating rooms use it because it is the opposite of red and rests the eyes. It places the site in medicine without stock imagery. |
| Orange (`--accent`, `--signal`) | Taken from the arrow in the logo. It marks the clean signal, the key part of a figure and the one main button. Nothing else. |
| Schibsted Grotesk for headings and interface | A newspaper grotesque: direct, readable, and already part of the brand. |
| Newsreader for case studies, articles and the bio | Long text reads better in a serif. It never appears in the interface. |
| Square corners, no shadows | Figures and bands separate content. Only the filter handle is round, because it is the one thing to grab. |
| A figure per case study | Each one draws that project's own facts (3.6 s to 1.1 s, 21 of 69 subjects), so the evidence is visible before the text is read. |
| One animation | The filter sweeps once on load to show that it moves. It is skipped for visitors who prefer reduced motion. |

## Rules

- Every number has a source in the project data. Illustrations that aren't data say so in the caption.
- Text meets WCAG AA (4.5:1) in both themes. Buttons and navigation are at least 44px tall.
- No em dashes, emoji or decorative arrows in site text.
- New case study: add its row in the database, then a summary and a figure in `lib/cases.tsx`. Without an entry it still works, with no figure.
