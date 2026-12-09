# Home page redesign (REBUILD_PLAN PR 3, raised bar)

**Date:** 2026-12-08
**Branch:** `redesign/home`, stacked on `perf/image-pipeline` (PR 7). PRs go into `staging` only.

## Intent
Turn the homepage into the site's main sales page for homeowners in Greater New Orleans, most of them on a phone. A visitor should be able to tell within seconds:
- what the business does
- where it works
- that it can be trusted

Then they should be able to call or ask for a quote without hunting for either. The page also has to carry the SEO targets in SEO_REMEDIATION P1-2 to P2-1.

## Starting point
`redesign/index.html`, the scrolling one-page prototype Ben chose. Its look stays:
- colours: midnight, ocean and aqua with a brass accent
- the Archivo font
- the pool-tile waterline band
- the New Orleans street-tile plaques for the service area

## What improves over the prototype
| Area | Prototype | Redesign |
|---|---|---|
| H1 | "Enjoy your pool. Leave the work to us." (no keyword) | "Pool service in New Orleans, handled every week." The brand line moves to the eyebrow. Ben can swap them back (open question 6). |
| Proof | Facts list that includes unconfirmed promises | A trust bar of confirmed facts only: licensed and insured, 500+ NOLA families, the real Google rating with a link to check it, and Mon to Sat hours |
| Copy accuracy | Mon to Fri hours, Westbank, "reply within one business day", "service report after every visit" | Facts come from `lib/business.ts` only. Unconfirmed claims are removed rather than shown. |
| Why us | Missing | New "Why homeowners pick us" section (SEO outline H2) built from confirmed facts |
| Pricing | Table of three "TBD" prices | "How pricing works": free assessment, price agreed before the first visit. No fake numbers. Becomes the plans table when the owner sends real prices. |
| Quote form | Front-end only | Posts to `/api/contact`, with inline validation, sending, success and failure states, and a phone fallback |
| Mobile | Sticky action bar | Kept: a Call and Free quote bar appears after the hero |
| Fonts | Archivo plus the app's six old fonts | Archivo only on the home page, self-hosted by next/font. The old fonts load only on the inner pages that still use them. |
| FAQ | 5 questions, some unconfirmed | 7 questions answered from confirmed facts, server-rendered, with FAQPage JSON-LD |
| Images | Static JPGs | next/image with AVIF/WebP, a priority hero and lazy gallery, and real alt text |

## Section order (one H1, eight H2s)
1. Hero: H1, sub-copy, quote and call buttons, real job photo, waterline band
2. Trust bar
3. **H2 Pool services in Greater New Orleans:** maintenance (lead), repair and renovation, each an H3 linking to `/services`
4. **H2 Why homeowners pick us**
5. **H2 Getting started takes one visit:** three numbered steps
6. **H2 Pools we look after:** 8-photo grid with a lightbox, linking to `/gallery`
7. **H2 What homeowners say:** the existing testimonials, unchanged, with a link to Google
8. **H2 How pricing works**
9. **H2 Where we work:** the five confirmed cities plus New Orleans neighbourhoods
10. **H2 Questions we hear a lot**
11. **H2 Get a free quote:** form plus phone, email and hours

## Non-goals
- No restyle of `/services`, `/gallery`, `/contact` or `/pricing` (that's PR 4). They get the new header and footer and keep their own bodies.
- No new claims, prices or reviews.

## Anti-goals
These would make the page a failure even if it technically works:
- Any claim the owner hasn't confirmed shows up on the page.
- The homepage gets slower than PR 7's 2.8s throttled LCP.
- The phone number is harder to reach than it is today.

## Open items for Ben (unchanged from REBUILD_PLAN)
- Testimonials are real? They stay as they are until confirmed.
- H1 choice.
- Westbank.
- Reply-time and service-report promises.
- Plan prices.
