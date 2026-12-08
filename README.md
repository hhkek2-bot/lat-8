# Heavy-Duty Forklift Rental & Industrial Logistics Website

Corporate profile and direct customer enquiry website for a Malaysian heavy-duty forklift rental, trailer/low-bed transportation, and industrial warehousing company serving Selangor and the Klang Valley.

## Tech Stack

- **Framework:** Next.js 16 (App Router, static prerendering)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`Barlow` + `Inter` self-hosted via `next/font/google`)
- **Icons:** `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3040`.

### Production Build & Verification

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Centralised Maintenance Guide

All business information, contacts, equipment details, images, and SEO metadata live in `src/data/` so updates do not require editing page layouts:

| File | Purpose |
|---|---|
| `src/data/company.ts` | Company name, SSM registration, address, operating hours, department contact persons, telephone numbers, WhatsApp numbers & prefilled messages, service areas |
| `src/data/equipment.ts` | 6T, 8T, 10T, and 15T forklift specifications, rental terms, applications, and sizing note |
| `src/data/services.ts` | Core services (`Lift. Move. Store.`), transportation categories, storage capabilities, and page FAQs |
| `src/data/media.ts` | Centralised image paths, dimensions, and alt text for all photographic slots |
| `src/data/seo.ts` | Per-page `<title>`, `<meta description>`, canonical URLs, Open Graph, and JSON-LD generators |

### Replacing Placeholder Photographs

1. Save optimised genuine company photographs (`.webp` or `.jpg`, matching the recommended aspect ratios) inside `public/images/`.
2. Update the `src`, `alt`, `width`, `height`, and set `isPlaceholder: false` for the corresponding entry in `src/data/media.ts`.
3. Rebuild and verify in the browser before deploying.

### Updating Telephone & WhatsApp Numbers

1. Edit `CONTACTS` in `src/data/company.ts`.
2. Set `phoneDisplay` (e.g. `+60 12-345 6789`), `phoneHref` (`tel:+60123456789`), and `whatsappNumber` (`60123456789` — digits only, Malaysian country code `60` without `+` or leading `0`).
3. Set `isPlaceholder: false` once verified.

## Analytics & Search Console

Copy `.env.example` to `.env.local` (or configure environment variables on your hosting platform):

```env
NEXT_PUBLIC_SITE_URL=https://your-verified-domain.com.my
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GSC_VERIFICATION=your-search-console-token
```

- Google Analytics 4 only loads when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is provided and the visitor accepts the analytics consent notice.
- `whatsapp_click`, `phone_click`, and `email_click` events fire automatically with `department` and `ui_location` dimensions.

## Routes

- `/` — Homepage (Hero, Company Strength, Services, Forklift Fleet, Heritage, Service Areas, Department Contacts)
- `/about-us` — Company history, fleet overview, and industrial client sectors
- `/forklift-rental` — Heavy-duty 6T, 8T, 10T, and 15T forklift specifications, applications, and FAQs
- `/transportation` — Trailer, low-bed trailer, and heavy machinery haulage services and FAQs
- `/storage-warehousing` — Machinery storage, equipment holding, and warehousing capabilities and FAQs
- `/contact-us` — Department contact directory, office details, and map placeholder
- `/privacy-policy` — PDPA and analytics privacy notice
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` — Search engine and AI crawler discovery endpoints

## Deployment

Deploy as a standard Next.js Node app (`npm run build && npm run start`) on Vercel, Cloudflare Pages/Workers (OpenNext), or a VPS behind Nginx/Caddy. Run `MISSING-INFORMATION-CHECKLIST.md` completely before setting the site live.
