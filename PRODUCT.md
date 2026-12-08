# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: homeowners along the Wasatch Front (Salt Lake City, Sandy, Draper, Murray, the Jordans, Cottonwood Heights, Park City) who are shopping for a hot tub or swim spa. They are comparing brands, sizes, power needs (110V vs 240V), cost and winter use before they spend a lot on a backyard purchase.

Secondary: people who already own a spa and need service, repair, parts, covers or water care.

## Product Purpose
The marketing site for Soakers, LLC, a family-owned hot tub and swim spa dealer in Midvale, Utah. Success means:
- the site ranks in local organic search (guides, model pages, service-area pages),
- visitors come to the showroom,
- visitors call the store.

The contact form exists but is not a primary goal.

## Positioning
A family-run dealership where you talk to the owners (Harvey, Wendy and their family) when you visit, and the team that sells your spa also services it. Founded in 2011, with a strong Google rating (live from the Places API, fallback in `src/_data/reviews.js`).

## Operating Context
- Showroom: 6905 S State St, Suite A, Midvale, UT. Open Mon–Sat, 10 AM–5 PM.
- Buyers research online, often on a phone, then visit or call. Utah winters and household electrical capacity are real factors in the decision.
- Financing is offered (see `/financing/`).

## Capabilities and Constraints
- Authorized dealer for Artesian Spas (Island Spas, Elite), Nordic Hot Tubs, TidalFit Swim Spas, South Seas Spas, Garden Spas, and Covana covers.
- Sales, service, repair, parts and financing.
- Static Eleventy 3 site with Sass, vendored Bootstrap 4 (purged) and vanilla JS, hosted on Netlify. Images go through `eleventy-img` and icons are a self-hosted Font Awesome subset.
- Lighthouse scores are currently 100 and must not regress. SEO, structured data and `llms.txt` matter.

## Brand Commitments
- Name: Soakers. Logo files are `src/img/logo*.png`.
- Voice: friendly, local, owner-run ("your neighborhood hot tub experts").

## Evidence on Hand
- Google rating and review count come from `src/_data/reviews.js`, a single source of truth. Never hard-code these numbers.
- Real photos: storefront, gallery, spa models, Covana covers and features (`src/img/`).
- Six published Google review excerpts with reviewer names live in `src/_includes/testimonials.njk`. Use only these real quotes; never invent or edit testimonials.
- No awards or sales figures are recorded. Do not fabricate them.

## Product Principles
1. Local and personal beats generic: name the owners, the showroom and the Wasatch Front.
2. Help buyers decide with straight answers on cost, power, winterization and brand differences.
3. Every page should make it easy to call or visit.
4. Performance and search visibility are part of the product, not polish.
5. State claims only when they're true and sourced; the rating always comes from the data file.
