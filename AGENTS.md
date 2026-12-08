# Project Instructions (`AGENTS.md`) — Industrial Forklift Rental & Logistics Website

> Permanent engineering, design, copywriting, SEO/GEO/AEO, conversion, and QA standards for this repository. All future work on this project must follow these rules.

## 1. Project Identity & Commercial Objective
- **Subject:** Traditional, long-established Malaysian industrial equipment rental and logistics company specialising in heavy-duty forklifts above 5 tonnes (6T, 8T, 10T, 15T), trailer and low-bed trailer transportation, and industrial storage and warehousing.
- **Core Proposition:** **Lift. Move. Store.**
  - **LIFT:** Heavy-duty forklift rental (6T, 8T, 10T, 15T; daily and monthly rental).
  - **MOVE:** Trailer and low-bed trailer transportation for machinery, equipment, and industrial cargo.
  - **STORE:** Industrial storage and warehousing solutions.
- **Primary Objective:** Digital company profile and direct customer enquiry channel for industrial B2B buyers (factories, manufacturers, logistics firms, freight forwarders, machinery dealers, engineering and construction contractors).
- **Non-Goals:** Do NOT build an e-commerce store, online checkout/booking engine, equipment marketplace, customer portal, or complex CMS/database backend.
- **Strict Truth & Placeholder Rule:** Never fabricate the company name, SSM registration number, establishment year, forklift model numbers, technical specs (load centre, mast height, fork dimensions), fleet breakdown, certifications, client names, warehouse dimensions, prices, or contact details. All unverified details must live in centralised config files under `src/data/` with clear `[VERIFY / PLACEHOLDER]` labels and be tracked in `MISSING-INFORMATION-CHECKLIST.md`.

## 2. UI/UX Design Standards
- **Visual Direction:** Established, practical, industrial corporate aesthetic. Dark charcoal/slate navy (`#0F172A` / `#1E293B`), clean white and light concrete grey surfaces (`#FFFFFF`, `#F4F5F7`), and high-contrast industrial safety amber accents (`#D97706` / `#F59E0B`).
- **Typography:** Restrained 2-font system (`Barlow` for headings, `Inter` for body and tabular specs). Strong visual hierarchy, generous whitespace, and clear scale contrast.
- **Craft Floor (Non-Negotiable):**
  - No eyebrow/kicker labels above headings. Let headings carry their own weight.
  - No decorative section numbers (`01 / 02 / 03`), gradient text, glassmorphism, neon glows, or hard neobrutalist offset shadows.
  - No Unicode emoji standing in for UI icons; use `lucide-react` with consistent stroke weight.
  - No one-sided coloured bars on rounded cards.
  - Clean rectangular or subtly rounded corners (`rounded` / `rounded-md` / `rounded-lg`), minimal motion, and zero unnecessary carousels.
- **Mobile-First & Navigation:** Simple six-page architecture (`/`, `/about-us`, `/forklift-rental`, `/transportation`, `/storage-warehousing`, `/contact-us`) with responsive mobile drawer navigation and zero horizontal overflow across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`).

## 3. Professional Copywriting Standards
- Write clear, factual, commercial **Malaysian British English** (e.g., *tonnes*, *tyres*, *specialising*, *warehousing*, *enquire*, *kilometres*).
- Keep headlines short, meaningful, and direct. Keep paragraphs concise so industrial procurement and operations managers can scan services within seconds.
- **Banned Claims (unless verified evidence is supplied):** "Malaysia's #1", "best forklift provider", "unbeatable prices", "guaranteed availability", "world-class solutions", "nationwide coverage", "24/7 support", "certified operators", "fully insured operations".
- **Anti-AI Copywriting:** Never use contrast reveals (*"It's not X, it's Y"*), negation triplets (*"No X, no Y, no Z"*), trailing participle clauses, or generic corporate buzzwords (*"empower"*, *"synergy"*, *"seamless"*, *"cutting-edge"*).
- **Load Caveat:** Always state on forklift rental pages that final equipment selection depends on load dimensions, load centre, lifting height, and site conditions.

## 4. Local SEO, GEO & AEO Standards
- **Target Geography:** Selangor and Klang Valley (Shah Alam, Klang, Port Klang, Bukit Raja, Pulau Indah, Subang, Puchong, Rawang, Meru, Kapar, Banting, Kuala Lumpur), plus extended regions (Nilai, Seremban, Negeri Sembilan) subject to confirmation. Never claim nationwide or East Malaysia (Sabah/Sarawak) coverage.
- **Technical SEO:** Unique `<title>` and `<meta name="description">` per route, single `<h1>` per page, logical `<h2>`/`<h3>` hierarchy, semantic HTML (`<header>`, `<main>`, `<nav>`, `<section>`, `<footer>`), self-referencing canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`, and descriptive alt text.
- **GEO & AEO:** Consistent NAP/entity facts across all pages, factual spec tables, direct Q&A/FAQ sections for customer questions, `/llms.txt`, and valid JSON-LD structured data (`LocalBusiness`, `Organization`, `Service`, `BreadcrumbList`, `FAQPage`) with zero fake reviews or ratings.

## 5. Conversion Rate Optimisation (CRO)
- **Primary Conversion Actions:** Direct **telephone calls (`tel:`)** and **WhatsApp enquiries (`https://wa.me/...`)** routed to the relevant department/contact person.
- Every service page and fleet section must present a clear, direct WhatsApp/call CTA with service-specific prefilled messages.
- Include a discreet floating WhatsApp quick-action button and prominent header contact button.
- Never gate contact numbers behind mandatory enquiry forms.

## 6. Photography & Media Rules
- Prioritise genuine company photographs once supplied. Never present stock photos or AI-generated imagery as actual company equipment, yard, or team.
- Until real photography is provided, use clearly labelled, dimensionally accurate placeholder frames managed centrally in `src/data/media.ts` so every photo slot can be swapped from one file.

## 7. Frontend Engineering & Maintainability
- **Stack:** Next.js App Router (TypeScript), Tailwind CSS v4, `lucide-react`, static/server-rendered output for maximum SEO and speed.
- **Centralised Data (`src/data/`):**
  - `company.ts` — company name, registration, history notes, contacts, phones, WhatsApp links, emails, address, hours, service areas.
  - `equipment.ts` — 6T, 8T, 10T, 15T forklift specifications, applications, and placeholders.
  - `services.ts` — Forklift Rental, Transportation, Storage & Warehousing details and FAQs.
  - `media.ts` — centralised photographic slots and alt texts.
  - `seo.ts` — per-page titles, descriptions, keywords, and JSON-LD builders.
- **Analytics:** Keep GA4 (`NEXT_PUBLIC_GA_MEASUREMENT_ID`) and Search Console (`NEXT_PUBLIC_GSC_VERIFICATION`) configurable via environment variables. Never hardcode fake IDs. Track `whatsapp_click` and `phone_click` events cleanly.

## 8. Quality Assurance Checklist (Before Any Launch or Release)
1. Run `npm run typecheck`, `npm run lint`, and `npm run build` with zero errors.
2. Verify all six core routes plus `/privacy-policy`, `/sitemap.xml`, `/robots.txt`, and `/llms.txt` return HTTP `200`.
3. Inspect browser screenshots across desktop (`1440x900`), tablet (`768x1024`), and mobile (`390x844`) for layout, contrast, typography, and zero horizontal overflow (`scrollWidth <= innerWidth`).
4. Verify every navigation link, mobile menu toggle, `tel:` link, `wa.me/` prefilled message link, and `mailto:` link.
5. Verify JSON-LD structured data, canonical links, heading hierarchy (exactly one `<h1>` per page), and alt attributes.
6. Confirm all unverified details remain clearly flagged in `MISSING-INFORMATION-CHECKLIST.md`.
