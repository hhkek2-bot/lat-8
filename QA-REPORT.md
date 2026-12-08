# Testing & Quality Assurance Report

**Project:** `heavy-forklift-rental`  
**Verification Date:** 2026-12-08 (Updated with genuine factory photography + unified 4K repair/grading pass)
**Runtime Tested:** Next.js 16.5.1 production build (`npm run build && npm run start`) on `http://127.0.0.1:3040`

## 1. Static Checks
- `npm run typecheck` (`tsc --noEmit`): **PASS** (0 errors)
- `npm run lint` (`eslint .`): **PASS** (0 errors, 0 warnings)
- `npm run build` (`next build`): **PASS** — static prerendering succeeded for all pages (`/`, `/about-us`, `/forklift-rental`, `/transportation`, `/storage-warehousing`, `/contact-us`, `/privacy-policy`, `/sitemap.xml`, `/robots.txt`) plus `/llms.txt`.

## 2. Photography Repair, Colour-Grading & 4K Mastering
- Processed 9 genuine factory photographs and 4 style-matched supplementary images (`service-storage`, `warehouse-interior`, `fleet-6t`, `fleet-15t`) through a unified OpenCV + Pillow pipeline (`scripts/process_photos.py`): edge-preserving denoising, LAB luminance/shadow recovery, overcast highlight rolloff, unified industrial colour balance, and Lanczos 4K upscaling + sharpening.
- Stored 4K masters (`3840×2160` / `3840×2560` / `3840×2880`) in `/Volumes/AI-Work/Media/heavy-forklift-rental-4k/` and exported high-DPI `.webp` web assets (`1600×1200` to `2400×1350`) to `public/images/`.
- Marked the 4 generated supplementary images transparently as illustrative visuals in `src/data/media.ts` and `MediaSlot.tsx`.

## 3. HTTP Route Verification
All endpoints returned **HTTP 200**:
- `/`
- `/about-us`
- `/forklift-rental`
- `/transportation`
- `/storage-warehousing`
- `/contact-us`
- `/privacy-policy`
- `/sitemap.xml`
- `/robots.txt`
- `/llms.txt`

## 3. Browser DOM, SEO, Link & Layout Checks (`agent-browser`)

| Route | `<h1>` Count | Broken Images | Overflow (`1440px` / `768px` / `390px`) | JSON-LD Blocks | `wa.me` Links | `tel:` Links |
|---|---|---|---|---|---|---|
| `/` | 1 | 0 (`9/9` loaded) | `false` / `false` / `false` | 1 (`LocalBusiness`) | 13 | 10 |
| `/about-us` | 1 | 0 (`1/1` loaded) | `false` / `false` / `false` | 2 (`LocalBusiness`, `BreadcrumbList`) | 4 | 4 |
| `/forklift-rental` | 1 | 0 (`4/4` loaded) | `false` / `false` / `false` | 4 (`LocalBusiness`, `BreadcrumbList`, `Service`, `FAQPage`) | 8 | 8 |
| `/transportation` | 1 | 0 (`2/2` loaded) | `false` / `false` / `false` | 4 (`LocalBusiness`, `BreadcrumbList`, `Service`, `FAQPage`) | 4 | 4 |
| `/storage-warehousing` | 1 | 0 (`2/2` loaded) | `false` / `false` / `false` | 4 (`LocalBusiness`, `BreadcrumbList`, `Service`, `FAQPage`) | 4 | 4 |
| `/contact-us` | 1 | 0 | `false` / `false` / `false` | 2 (`LocalBusiness`, `BreadcrumbList`) | 7 | 12 |
| `/privacy-policy` | 1 | 0 | `false` | 2 (`LocalBusiness`, `BreadcrumbList`) | 2 | 2 |

- **Console / Page Errors:** None.
- **Mobile Navigation Toggle (`390x844`):** Verified click on `button[aria-label="Open navigation menu"]` renders `#mobile-navigation` cleanly with Call and WhatsApp actions.
- **Measured Browser Web Vitals (`agent-browser vitals` on local production build):**
  - `/`: TTFB `0.7ms`, FCP `120ms`, LCP `120ms`, CLS `0`
  - `/forklift-rental`: TTFB `1.1ms`, FCP `148ms`, LCP `148ms`, CLS `0`
- **Note on Lighthouse:** Formal Google Lighthouse audit was not run via separate CLI; above metrics are actual headless Chromium Web Vitals measured locally against the production build. Re-run Lighthouse against the deployed HTTPS staging URL once genuine photography and verified domain/contact data are populated.

## 4. Visual Inspection Fixes Applied During QA
1. Escaped XML ampersands (`&amp;`) inside generated SVG placeholder plates after initial browser check flagged 4 SVGs failing XML parsing.
2. Set `loading="eager"` in `src/components/MediaSlot.tsx` so below-the-fold placeholder plates render immediately on scroll and full-page capture.
3. Refined email text wrapping (`min-w-0 break-words`) and single-line `WhatsApp` / `Call` button labels in `src/components/ContactCard.tsx` and `src/components/ContactActions.tsx` after inspecting the first `desktop-home.png` and `desktop-contact-us.png` renders.

## 5. Preview Screenshots Inspected
- `/Users/kekheanhooi/.local/share/opencode-vertex/tmp/opencode/hfl-qa/desktop-home.png`
- `/Users/kekheanhooi/.local/share/opencode-vertex/tmp/opencode/hfl-qa/desktop-about-us.png`
- `/Users/kekheanhooi/.local/share/opencode-vertex/tmp/opencode/hfl-qa/desktop-forklift-rental.png`
- `/Users/kekheanhooi/.local/share/opencode-vertex/tmp/opencode/hfl-qa/desktop-transportation.png`
- `/Users/kekheanhooi/.local/share/opencode-vertex/tmp/opencode/hfl-qa/desktop-storage-warehousing.png`
- `/Users/kekheanhooi/.local/share/opencode-vertex/tmp/opencode/hfl-qa/desktop-contact-us.png`
- `/Users/kekheanhooi/.local/share/opencode-vertex/tmp/opencode/hfl-qa/mobile-home.png`
- `/Users/kekheanhooi/.local/share/opencode-vertex/tmp/opencode/hfl-qa/mobile-menu-open.png`
