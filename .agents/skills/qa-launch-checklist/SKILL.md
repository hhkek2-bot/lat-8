---
name: qa-launch-checklist
description: Run build, SEO/GEO/AEO metadata, responsive layout, WhatsApp/telephone link, and browser screenshot verification for heavy-forklift-rental before completing changes.
---

# QA & Launch Verification Workflow

Run these checks before declaring any milestone complete in `heavy-forklift-rental`:

1. **Static Verification:**
   - `npm run typecheck`
   - `npm run lint`
   - `npm run build`
2. **Route & Machine-Readable Endpoints:**
   - Start production server (`npm run start`) or preview server and verify HTTP 200 on `/`, `/about-us`, `/forklift-rental`, `/transportation`, `/storage-warehousing`, `/contact-us`, `/privacy-policy`, `/sitemap.xml`, `/robots.txt`, and `/llms.txt`.
3. **DOM, SEO & Link Audit (Browser):**
   - Confirm exactly one `<h1>` per page and logical `<h2>`/`<h3>` hierarchy.
   - Confirm unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, and valid `<script type="application/ld+json">`.
   - Confirm zero broken internal links and verify every `tel:` and `https://wa.me/` link uses valid international formatting.
4. **Responsive Layout & Visual Inspection:**
   - Capture screenshots at desktop (`1440x900`), tablet (`768x1024`), and mobile (`390x844`).
   - Verify `document.documentElement.scrollWidth <= window.innerWidth` on every route and breakpoint.
   - Inspect screenshots directly with the `read` tool to confirm contrast, alignment, typography, and placeholder clarity.
5. **Pre-Launch Gate:**
   - Ensure `MISSING-INFORMATION-CHECKLIST.md` lists every remaining placeholder before public deployment.
