# NOLA Pool Solutions: Rebuild Plan (scrolling one-page direction)

**Decided 2026-12-08:** the rebuild follows `../redesign/index.html`, the scrolling one-page prototype. The no-scroll multi-page prototype (`../redesign/site/`) is retired.
**Authority:** `SEO_REMEDIATION.md` wins over `SEO_CHECKLIST.md` and `CODE_SEO_IMPROVEMENTS.md` wherever they disagree. Its copy rules apply here: no em dashes, no invented prices, reviews or credentials, and `[BEN: confirm X]` for anything missing.
**Status:** waiting for Ben's go-ahead. No code has changed yet.

---

## Site shape

| URL | What it becomes |
|---|---|
| `/` | The one-page prototype: hero, services, how it works, gallery preview, reviews, plans teaser, service area, FAQ, quote form. This page carries the SEO targets: one H1, 5+ H2s, 500+ words, visible phone and service area. |
| `/services` | Kept as its own page and restyled. Fuller write-ups of maintenance, repair and renovation. |
| `/gallery` | Kept and restyled. The home page "See the full gallery" link goes here. The owner's new photos land here. |
| `/pricing` | **New and live.** The plans in full plus one-time services. It launches when the owner sends real numbers. |
| `/contact` | Kept and restyled. Uses the same form component as the home page. |

Keeping the existing URLs avoids throwing away pages Google already indexes. The home page nav uses anchors for its own sections and links out to the full pages.

---

## Phases (one branch and one PR each; `npm run build` and `npm run lint` before each PR)

### PR 1: Accuracy fixes on the current site (SEO_REMEDIATION P0). Small; ship first.
The live site carries risky schema right now, so this goes out before the redesign.
- **New file, `lib/business.ts`:** the single source of truth for SEO_REMEDIATION §1 facts (name, phone, email, areas, hours, URL).
- **`components/StructuredData.tsx`:**
  - Remove `aggregateRating` (the 50 reviews) and the per-testimonial `Review` blocks.
  - Replace the two hours specs, including the expired 2025 Saturday one, with a single Mon to Sat, 8:00 to 17:00 spec.
  - Remove `addressArea`.
  - Read the facts from `lib/business.ts`.
- **`ContactSection.tsx`, `ContactShowcase.tsx`, `PricingShowcase.tsx`:** change `tel:15044503496` to `tel:+15044503496`.
- **Tests:** update any that assert the removed schema.
- **Accept when:** validator.schema.org and the Rich Results Test show zero errors on the preview URL.

### PR 2: Image pipeline (SEO_REMEDIATION P1-1)
- **`next.config.ts`:** turn on AVIF and WebP. Drop the Supabase remote pattern if nothing uses it.
- **One-off `sharp` script:** resize everything in `public/` to a max 2400px long edge at JPG quality 80. Today `public/` holds 82MB of photos (`nps-images` 35MB, `nps-newest-images` 47MB) plus the 5.9MB hero. Report sizes before and after in the PR.
- **`public/nps-cleaning.MP4` (46MB):** re-encode for web, or confirm it isn't loaded on page load.
- **Accept when:** homepage image weight is under 1MB.

### PR 3: Home page rebuild
Port `redesign/index.html` into Next.js components:
- **Design system:**
  - The prototype's tokens go into `globals.css`.
  - Archivo through `next/font` replaces the six Google fonts loaded today (Plus Jakarta, Work Sans, Playfair, Bebas, Montserrat, Cormorant). That's also a performance win.
- **New components under `components/home/`:**
  - Server-rendered: `SiteHeader`, `Hero`, `Services`, `Steps`, `Reviews`, `PlansTeaser`, `ServiceArea`, `Faq`, `QuoteSection`, `SiteFooter`.
  - Client components: `GalleryPreview` + `Lightbox`, `QuoteForm`, `MobileMenu`, `ActionBar`.
- **Hero image:** `next/image` with `priority` and `sizes`, not a CSS background.
- **`QuoteForm`:** posts to the existing `/api/contact` (Resend). Its service values already match the API's labels.
- **FAQ:** server-rendered `<details>` plus `FAQPage` JSON-LD. Its answers come from §1 facts only.
- **Metadata:** the 156-character meta description from SEO_REMEDIATION P1-4. Drop `keywords`.
- **Retire:** `Navigation.tsx`, `Footer.tsx`, `HomeShowcase.tsx`, `HeroSection.tsx`, and the old `FAQ.tsx`/`Breadcrumbs.tsx` once nothing imports them.
- **Accept when:** the Lighthouse mobile median of 3 runs on the preview shows LCP under 2.5s and Performance 85+. The page has one H1, 5+ H2s and 500+ words.

### PR 4: Inner pages and pricing
- Restyle `/services`, `/gallery` and `/contact` with the new components. Each gets its own `title`, `description` and canonical.
- Rebuild `/pricing` from `PricingShowcase.tsx` in the new style:
  - Remove the dev-only guard and the `noindex`.
  - Add it to the nav and `sitemap.ts`.
  - **Blocked on the owner's real tiers and prices.**
- Gallery: add the owner's photos (resized through the PR 2 script) with real alt text.

### PR 5: Analytics and hygiene (SEO_REMEDIATION P2)
- `@vercel/analytics` and `@vercel/speed-insights` in the layout. **Ben's step:** enable them in the Vercel dashboard.
- An OG image (1200x630) cut from the hero photo. Today the OG image is the logo.
- `public/llms.txt` (10 minutes, no more).
- Re-run the Scale Rankings audit and attach the before and after scores.

---

## Open questions (needed before the PR they block)

| # | Question | Blocks |
|---|---|---|
| 1 | Which branch does Vercel deploy from? There's no `main` on GitHub, and production matches `claude/nola-pool-solutions-setup-...`. | PR 1 |
| 2 | Hours. §1 says Mon to Sat 8 to 5. The prototype says Mon to Fri 8 to 5, Saturday by appointment. | PR 1 |
| 3 | Is the Westbank served? It's in the prototype's area list but not in §1. | PR 3 |
| 4 | Can we say "Reply within one business day" and "Service report after every visit"? They're in the prototype but not in §1. | PR 3 |
| 5 | Are the testimonials (Sarah M., James R., Lisa T., Michael K.) real customer quotes? If not, use real Google reviews. | PR 3 |
| 6 | H1 choice. Keep the prototype's "Enjoy your pool. Leave the work to us." with the keyword in the subhead, or switch to "Pool Service in New Orleans"? | PR 3 |
| 7 | Plan names, inclusions and prices, plus one-time service prices, from the owner. | PR 4 |
| 8 | Photos from the owner. | PR 4 |
