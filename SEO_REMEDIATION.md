# NOLA Pool Solutions: SEO and Performance Remediation Plan

**Source:** The Scale Rankings SEO audit ("Report 66"), run against https://nolapoolsolutions.com, December 2026. Overall score 52/100 (On-Page 79, GEO 63, Links 15, Usability 18, Performance 36).
**Prepared by:** Sproutflow Studio (Ben Hankins), reviewed against the repo.
**Audience:** Claude Code, working in the `nps` repo.

---

## 0. How to work this plan (read first)

1. **Use the deployed branch, not the synced setup branch.** The branch `claude/nola-pool-solutions-setup-011CUsF2CYaWRG1YoG5NHM9D` is stale. Production has a different `<title>`, a JSON-LD block, `robots.txt` and `sitemap.xml` that the setup branch doesn't have. Before anything else, run `git branch -a`, find the branch Vercel deploys from (most likely `main`), and confirm with Ben before you continue.
2. **Verify each finding against the current code before you change it.** File names and line details below come from the stale branch. If something is already fixed, mark it done and skip it.
3. **Confirm the plan with Ben before editing.** For each phase, list the files you'll touch and what changes, then wait for his go-ahead.
4. **Work one phase at a time.** Use one branch and one PR per phase, keep each PR small, and run `npm run build` and `npm run lint` before you open it.
5. **Copy rules:** never use em dashes. Don't make up prices, credentials, awards, testimonials, or review counts. When a fact is missing, write `[BEN: confirm X]` and move on.

---

## 1. Business facts (source of truth)

Ben confirmed these. Use them in schema, on-page copy and metadata, and keep them identical everywhere.

| Fact | Value |
|---|---|
| Business name | NOLA Pool Solutions |
| Phone | (504) 450-3496 / `tel:+15044503496` |
| Email | nolapoolsolutions@gmail.com |
| Address | **None shown.** Service-area business, no street address on the site or in schema. |
| Service area | New Orleans, Metairie, Kenner, Covington, Mandeville (Greater New Orleans) |
| Hours | Mon to Sat, 8:00 AM to 5:00 PM |
| Trust claim | "Licensed, insured, trusted by 500+ NOLA families" (accurate, keep it) |
| Canonical URL | `https://nolapoolsolutions.com` (apex, https, no www) |
| Google reviews | 5.0 rating from 3 reviews as of Dec 2026 |

---

## 2. Priority summary

| # | Item | Why | Priority |
|---|---|---|---|
| P0-1 | Remove `aggregateRating` from JSON-LD | Schema claims 50 reviews, Google shows 3. Inaccurate review markup can trigger a manual action. | Critical |
| P0-2 | Fix the placeholder phone `tel:+15045550123` | The contact section dials a fake 555 number | Critical |
| P0-3 | Fix the expired Saturday hours in schema | `validThrough: 2025-12-31` has passed | High |
| P1-1 | Image pipeline (hero and backgrounds) | Mobile LCP 33.4s, 6.06MB of images, 0% compressed | High |
| P1-2 | Homepage heading structure and content depth | 0 H2 tags, 154 words of text | High |
| P1-3 | Visible phone and service area on the page | The audit found no phone on the page | Medium |
| P1-4 | Shorten the meta description | 185 characters, target 120 to 160 | Medium |
| P2-1 | FAQ section | No Q&A content (GEO, AI answers) | Medium |
| P2-2 | Vercel Web Analytics | No analytics detected | Medium |
| P2-3 | Metadata hygiene (OG, metadataBase, double footer) | Cleanup | Low |
| P2-4 | `llms.txt` | Low effort, uncertain value | Low |

---

## 3. Phase P0: Accuracy and compliance fixes (do first, one small PR)

### P0-1. Remove `aggregateRating` from the LocalBusiness JSON-LD
- **Current (prod):** `aggregateRating: { ratingValue: 5, reviewCount: 50, bestRating: 5, worstRating: 1 }`
- **Problem:** The Google Business Profile shows 3 reviews. Google's review snippet guidelines also say LocalBusiness and Organization pages that mark up reviews about themselves ("self-serving" reviews) aren't eligible for star rich results. So this markup earns nothing and adds risk.
- **Change:** Delete the `aggregateRating` block. Don't add `Review` markup for the on-page testimonials either.
- **Accept when:** The Google Rich Results Test on the deployed URL shows LocalBusiness with no review or rating warnings.

### P0-2. Replace the placeholder phone
- **Current (setup branch):** `components/sections/ContactSection.tsx` has `href="tel:+15045550123"`.
- **Change:** Search the whole repo: `grep -rn "555\|tel:" app components`. Replace every phone with `tel:+15044503496` and display text `(504) 450-3496`. Better still, define it once in a `lib/business.ts` constants file (see P1-3) and import it.
- **Accept when:** No `555` numbers are left in the repo and every `tel:` link points to the real number.

### P0-3. Fix the opening hours in schema
- **Current:** Mon to Fri is one spec. Saturday is a second spec with `validFrom: 2025-01-01` and `validThrough: 2025-12-31`.
- **Change:** Use a single `OpeningHoursSpecification` with `dayOfWeek` Monday through Saturday, `opens 08:00`, `closes 17:00`, and no `validFrom` or `validThrough`.
- **Also in this PR:**
  - Remove `addressArea` from `PostalAddress`. It isn't a valid schema.org property.
  - Keep `addressLocality`, `addressRegion` and `addressCountry` only. Don't add `streetAddress`.
  - Keep `areaServed` and the `GeoCircle` `serviceArea`.
- **Accept when:** The Schema Markup Validator (validator.schema.org) reports zero errors or warnings.

---

## 4. Phase P1: Performance (one PR)

The audit's mobile numbers: LCP 33.4s, Speed Index 9.7s, "Improve image delivery" with 10.95s of estimated savings. Images are 6.06MB of the 6.44MB page and 0% compressed. Desktop LCP is 3.1s. Server response (0.23s) and JS (0.16MB) are fine, so **images are almost the whole problem.**

### Root cause
`components/pages/HomeShowcase.tsx` (and `HeroSection.tsx`, `ContactShowcase.tsx`) load full-size Unsplash originals through inline CSS:
```tsx
style={{ backgroundImage: 'url(/zhiqiang-wang-uWB32BEOnuw-unsplash.jpg)' }}
```
A CSS background skips `next/image`. That means no resizing, no AVIF or WebP, no responsive `srcset`, and no preload priority. The browser downloads the full original on every device, and that photo is the LCP element.

### Changes
1. **Swap CSS backgrounds for `next/image`** in every full-bleed section (HomeShowcase, HeroSection if it's used, ContactShowcase, and any others `grep -rn "backgroundImage" components app` finds):
   ```tsx
   <Image
     src="/zhiqiang-wang-uWB32BEOnuw-unsplash.jpg"
     alt=""            // decorative; the overlay text carries meaning
     fill
     priority          // ONLY on the above-the-fold homepage hero
     sizes="100vw"
     quality={70}
     className="object-cover"
   />
   ```
   Keep the gradient overlay `div`s as they are, layered above the image.
2. **Turn on modern formats** in `next.config.ts`:
   ```ts
   const nextConfig: NextConfig = {
     images: { formats: ["image/avif", "image/webp"] },
   };
   ```
3. **Pre-shrink the source files in `/public`.** Unsplash originals often run 3 to 8MB at 5000px or wider. Resize each one to a max of 2400px on the long edge and re-encode as JPG at quality about 80. Use `sharp` in a one-off script, then delete the script. Keep the filenames so imports don't break. Check file sizes before and after, and report them in the PR.
4. **Gallery:** `GalleryShowcase.tsx` already uses `next/image` with `sizes`. Leave it as is. Don't add `priority` there.
5. **Redirects ("Avoid multiple page redirects", 0.63s on mobile):** This is Vercel domain config, not code. In the PR description, note that `www.nolapoolsolutions.com` and `http://` should each send a single 308 straight to `https://nolapoolsolutions.com`. Ben will check this in the Vercel dashboard. Don't add redirect rules to `next.config.ts` unless Ben asks.

### Accept when
- Lighthouse mobile on the Vercel preview URL shows LCP under 2.5s and a Performance score of 85 or higher. Run it 3 times and report the median.
- Total transferred image weight on the homepage is under 1MB.
- No visual change to the hero beyond normal compression.

---

## 5. Phase P1: On-page content and structure (one PR, Ben reviews the copy)

### P1-2. Homepage heading structure and content depth
- **Current:** HomeShowcase has one H1 ("NOLA Pool Solutions"), short paragraphs, CTAs and a testimonial carousel. It has 0 H2s and about 154 words.
- **Target:** 500 to 800 words of real content and a clear H1 > H2 > H3 outline, without breaking the full-screen hero.
- **Approach:** Keep the hero as the first viewport. Below it, add sections that are server components wherever possible. Only the carousel needs `'use client'`, so pull it out into its own small client component.
- **Suggested outline:**
  - **H1:** Pool Service in New Orleans (or keep the brand H1 and put the keyword in the subhead. Show Ben both options.)
  - **H2:** Pool Services
    - **H3:** Weekly and Bi-Weekly Pool Maintenance
    - **H3:** Pool Equipment Repair (pumps, filters, heaters, automation)
    - **H3:** Pool Renovation Guidance (resurfacing, tile, upgrades)
    - Each H3 gets 2 to 3 sentences and a link to `/services`. Reuse descriptions from the schema `hasOfferCatalog`.
  - **H2:** Service Areas
    - One short paragraph naming New Orleans, Metairie, Kenner, Covington and Mandeville.
  - **H2:** Why NOLA Pool Solutions
    - Licensed, insured, 500+ families, same-week repairs, plus the "crystal-clear water every week" promise.
    - Every claim must come from section 1 or the existing copy. No new claims.
  - **H2:** What Our Customers Say (the existing carousel)
  - **H2:** Frequently Asked Questions (see P2-1)
  - **H2:** Get a Free Quote
    - Phone, email, hours and the CTA button.
- **Testimonials:** Don't write new ones. Keep the existing four as they are. `[BEN: confirm these are real customer quotes]` If they turn out to be placeholders, swap them for real Google reviews.

### P1-3. Visible phone and service area (NAP)
- **Change:** Create `lib/business.ts` that exports the facts from section 1. Use it in:
  - `Footer.tsx`: add a click-to-call phone, "Serving Greater New Orleans", and the hours.
  - The new "Get a Free Quote" section.
  - Contact pages and sections.
  - The JSON-LD generator, so schema and page can't drift apart.
- **Note:** `app/page.tsx` renders `<Footer />` and `app/layout.tsx` also renders `<Footer />`. If prod still does this, the homepage shows two footers. Remove the one in `page.tsx`.

### P1-4. Meta description
- **Current:** 185 characters.
- **Replace with** (156 characters): `Pool maintenance, equipment repair, and renovation in New Orleans, Metairie, and the Northshore. Licensed and insured. Call (504) 450-3496 for a free quote.`
- Leave the title as is. "Premium Pool Services in New Orleans | NOLA Pool Solutions" is 58 characters, which is already optimal.

---

## 6. Phase P2: GEO, analytics, hygiene (one PR)

### P2-1. FAQ section
- **Placement:** On the homepage under its own H2, using `<details>`/`<summary>` or plain H3 + paragraph pairs. Either way, the answers must be in the server-rendered HTML.
- **Draft 6 to 8 questions.** Fill answers from section 1 and use `[BEN: confirm]` for any unknowns:
  - What areas do you serve?
  - How often should my pool be serviced in New Orleans? (`[BEN: confirm weekly vs bi-weekly guidance]`)
  - What's included in weekly maintenance? (Chemistry testing, cleaning, equipment inspection, per the schema.)
  - Do you repair pumps, filters, and heaters?
  - Are you licensed and insured?
  - How do I get a quote?
  - What are your hours?
  - How much does pool service cost? (`[BEN: confirm whether to publish ranges]`)
- **Schema:** Adding `FAQPage` JSON-LD is fine. Google limited FAQ rich results to authoritative government and health sites in 2023, so expect no star or snippet change. The payoff is the content itself, for AI answers and long-tail queries.

### P2-2. Vercel Web Analytics
- Run `npm i @vercel/analytics`.
- In `app/layout.tsx`, add `import { Analytics } from "@vercel/analytics/next"` and render `<Analytics />` inside `<body>`.
- Optional: add `@vercel/speed-insights` too, for field Core Web Vitals data. The audit says Google has no real-user CWV data for this site yet.
- **Ben's step:** Enable Web Analytics on the project in the Vercel dashboard. Note this in the PR.

### P2-3. Metadata hygiene (`app/layout.tsx`)
- Add `metadataBase: new URL("https://nolapoolsolutions.com")`.
- Add `alternates: { canonical: "/" }` on the homepage. Each other route gets its own canonical.
- Fill out `openGraph`: `url`, `siteName`, `locale: "en_US"`, and `images` (1200x630). Create an OG image from the hero photo if there isn't one.
- Give every route (`/services`, `/gallery`, `/contact`, etc.) its own `title` and `description` through per-route `metadata` exports.
- Remove the `keywords` meta. Search engines ignore it.

### P2-4. `llms.txt` (optional, low value)
- Add `public/llms.txt`: a markdown summary of the business (section 1), the services list, and links to the main pages.
- This costs about 10 minutes. No major AI search engine has confirmed it uses the file, so don't spend more time on it than that.

### P2-5. Freshness and trust (only with Ben's input)
- If Ben supplies a license number, an association membership (for example a CPO certification), or years in business, add them to "Why NOLA Pool Solutions" and to schema (`hasCredential` or `foundingDate`). **Don't invent any of these.**

---

## 7. Out of scope for code (Ben handles, listed so Claude doesn't attempt them)

| Report item | Disposition |
|---|---|
| "Execute a Link Building Strategy" | Not code. The current 33 backlinks are almost all link-farm or report-spam domains (`.sbs`, `.top`, `quero.party`, a Telegram anchor). Google generally ignores these, so no disavow is needed unless there's a manual action. Real wins come from local citations: Yelp, BBB, Nextdoor, Angi, HomeAdvisor, chamber of commerce. |
| Complete the GBP address | Leave it blank. Service-area businesses should hide their address in GBP. Do change the GBP website URL from `http://` to `https://nolapoolsolutions.com/` to cut a redirect hop. |
| Add SPF record | DNS, not code. It only matters once mail is sent from an `@nolapoolsolutions.com` address. Current mail goes through Gmail. |
| Facebook / X / Instagram / LinkedIn / YouTube | Only link profiles that exist and are active. When they exist, add them to the footer and to schema `sameAs`. |
| "Rendering Percentage 1%" | No action. Next.js server-renders the page, so the content is already in the initial HTML. A low gap between raw and rendered HTML is good for crawlers. |
| Hreflang | Not needed. The site is English-only and single-market. |

---

## 8. Definition of done (whole plan)

- [ ] Rich Results Test and Schema Validator both pass with zero errors.
- [ ] No placeholder phone numbers. One `lib/business.ts` source of truth.
- [ ] Lighthouse mobile: LCP under 2.5s, Performance 85 or higher (median of 3 runs on prod).
- [ ] Homepage: one H1, at least 5 H2s, 500 or more words, visible phone and service area.
- [ ] Meta description is 120 to 160 characters.
- [ ] Vercel Analytics is receiving events.
- [ ] Every `[BEN: confirm]` placeholder has been resolved or removed before merge.
- [ ] Re-run The Scale Rankings audit and attach the before and after scores to the final PR.
