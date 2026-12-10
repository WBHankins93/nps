# NOLA Pool Solutions design system

**Status:** adopted 2026-12-09 with the "job plate" homepage hero (PR #8).
**Applies to:** every page. The homepage follows it now. `/services`, `/gallery`, `/contact` and `/pricing` move to it in REBUILD_PLAN PR 4.
**Code:** tokens and components are in `app/site.css` (scoped under `.nps`) and `components/site` and `components/home`.

## Core direction
A working pool company's field notebook: real job photos, pinned with ink "plates" of text, ruled ledgers instead of card grids, and the pool-tile waterline and New Orleans street tiles as the only decoration. It should look like a specific local trade, not a template. It is also a sales page, so the next step is always obvious, and calling is always the easiest one.

Every page passes these checks:
1. Could this belong to any other company? If yes, it needs a real photo, a local detail, or a tile.
2. Can a phone visitor call without scrolling or hunting?
3. Is every fact on the page in `lib/business.ts`?

## Business rules (these override any style rule)
- **Calling stays easy.** On phones the Call button is on the first screen, the header has a call icon, and the sticky bar appears after the hero. Call is the primary action on dark surfaces and in the phone bar.
- **Real photos only.** Use the owner's job photos from `public/nps-newest-images` and `public/nps-images`. No stock photos and no generated images.
- **Facts only from `lib/business.ts`.** No invented prices, reviews, response times or service areas. Unknowns become a `[BEN: confirm X]` comment, never page copy.
- **No em dashes** in copy.
- **One H1 per page**, and it names the place (New Orleans).
- **WCAG AA:** 4.5:1 for body text and 3:1 for large text, over photos too. Use a gradient or a plate rather than lowering contrast.

## Palette (named by material)
| Token | Material | Use |
|---|---|---|
| `--ink` #0B1F3F | deep pool water at night | text on light; plates, the reviews band and the quote band |
| `--deep` #12345A | shaded water | secondary dark surface |
| `--ocean` #1B5A7D | pool water in shade | primary button on light surfaces, links, icons |
| `--cobalt` #1E4F9C | glazed cobalt tile | waterline tiles, street-tile plaques |
| `--aqua` #8ED5E0 | sunlit pool water | primary button on dark, plate top edge, kicker on dark |
| `--aqua-soft` #D7F0F3 | shallow end | success states |
| `--coping` #EEF2F2 | cool limestone coping | alternate section background |
| `--brass` #B8956A | pool hardware | stars and focus rings only, never large areas |
| `--muted` #4A5B6E | wet concrete | body copy on light |
| `--line` #D5DDE2 | grout | rules and borders |

Sections alternate paper (#F8FAFB), coping and ink. Never put two same-coloured sections next to each other.

## Typography
- **One family:** Archivo (variable width and weight), loaded by `next/font`. Its width axis does the work that extra fonts used to.
- **Display:** `font-stretch` 62 to 72% (condensed), weight 800 to 850, line-height 0.9 to 1.05, word-spacing 0.06 to 0.1em. Hero H1 is `--fs-hero`, H2 is `--fs-h2`.
- **H3:** 80 to 88% width, weight 700 to 800.
- **Body:** 100% width, 1.0625rem at line-height 1.6, `--muted` on light.
- **Kickers and meta labels:** uppercase, 0.75 to 0.8125rem, weight 600 to 700, tracking 0.14 to 0.2em.
- Tracking goes tight for display and wide for labels. Don't add a second typeface.

## Layout
- Max width 1200px. Gutter `clamp(16px, 4vw, 48px)`. Section padding `clamp(64px, 9vw, 120px)`.
- **Asymmetric two-column splits** (4:8, 5:7 or 7:5): a heading block on one side, content on the other. No centred marketing blocks.
- **Ledgers, not card grids:** lists of points, facts and FAQs are ruled rows. A 2px ink rule on top, 1px `--line` rules between rows, label left and text right (stacked on phones). Examples: Why us, How pricing works, the FAQ.
- **One featured item where there are several:** one lead review set large, the rest in a ruled column. One lead service with a big photo, the rest as smaller rows.
- Corners are square or nearly square: 0 for plates and the form, 3px for buttons, 4px for photos.

## Photos
- Real job photos, cropped with `object-fit: cover`, served through `next/image` with real `sizes`, alt text that describes the pool, and `priority` only on the hero.
- **The plate:** text over or beside a photo sits on an opaque ink plate with a 4px aqua top edge, pinned to an edge of the photo (hero: lower left). Text never sits directly on a busy photo.
- **Captions:** small tracked uppercase on a translucent ink chip (`rgba(11,31,63,.6)`). Only true statements, e.g. "A pool we look after".
- Most job photos are portrait. Full-width bands need the landscape ones (`hero-background.jpg`, `IMG_1_5640.jpg`) or new landscape shots from the owner.

## Decoration
Only two motifs, both local and both earned:
- **Waterline:** two courses of glazed tile (cobalt, mid blue, aqua) at the bottom of the hero. Use it once per page, at the first dark-to-light edge.
- **Street-tile plaques:** cobalt-bordered tiles in the style of New Orleans sidewalk street names, for place names only (service area).
No gradients as decoration, no glassmorphism cards, no drop shadows on content, no stock icons as illustrations. Icons are small stroke icons beside facts (trust bar, checks, contact).

## Buttons and links
| Kind | Look | Use |
|---|---|---|
| Call (primary on dark) `.btn--water` | aqua fill, ink text, phone icon | hero, dark bands |
| Primary on light `.btn--primary` | ocean fill, white text | quote form, pricing, phone bar Call |
| Secondary on dark `.btn--ghost` | 2px white 55% border, white text, → arrow | "Get a free quote" beside Call |
| Secondary on light `.btn--ghost-dark` | white fill, `--line` border | phone bar Free quote |
| Text link `.text-link` | bold ink, 2px aqua underline | "See the full gallery", "See repair services" |

- 52px tall (44px in the header, 48px in the phone bar), 3px radius, weight 700.
- **Hover:** fill or border brightens in 150 to 200ms, and the arrow moves 2px. **Focus:** a 3px brass ring.
- At most two actions together, and never of equal weight.

## Header and footer
- **Header:** white, sticky, one line: logo and wordmark, five links, phone number, "Get a free quote". Under 1080px the links go into a menu. Under 640px only the call icon and the menu button remain.
- **Footer:** darkest ink (#081830). Brand blurb, then Services, Customers and Contact columns, then a legal row listing the service areas.

## Motion
Motion is water-like, short, and happens once:
- **Waterline:** tiles lay left to right on load (1.4s).
- **Plate:** a single upward clip-path wipe on load (0.6s, ease-out). Never fade-up.
- **Shimmer:** a faint light band drifts across the hero water every 11s. Transform only, under 8% opacity.
- **Gallery:** photos scale 3% on hover.
- Nothing animates on scroll and nothing bounces. `prefers-reduced-motion` turns all of it off, and the page must look complete at rest.

## Phones
- Keep the photo first: hero photo at 38% of screen height, with the plate overlapping it by 56px and the waterline under the plate.
- Call is visible on a 390x844 screen without scrolling.
- Two-column splits stack (heading first). Ledger rows stack label over text. On the quote section the form comes before the contact details.
- The sticky phone bar (Call primary, Free quote secondary) shows once the hero is gone and hides over the quote form.
- Touch targets are at least 44px.

## Speed budget
- Homepage LCP at or under 2.0s on the throttled mobile test (Slow 4G, 4x CPU). It measured 1.1s with the job plate hero.
- One font family. Hero image `quality` 55. Everything below the hero lazy-loads.

## New sections and pages
Start from the parts above: a kicker, a condensed H2 and a short lede on one side; a ledger, a lead item, or a photo with a plate on the other. Add a photo before adding an icon. If a new section needs a card grid, it probably needs a ledger instead.
