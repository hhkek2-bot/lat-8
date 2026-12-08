# Missing Company Information Checklist (Pre-Launch Gate)

> Verified details from `https://lianann.antbuildz.com/` are now integrated. Complete the remaining unchecked items with management before public launch.

## 1. Corporate Identity & Legal (`src/data/company.ts`, `.env`)
- [x] Verified trading/brand name (`Lian Ann Transport`)
- [x] Registered legal name (`Lian Ann Lorry Transport & Forwarding Sdn Bhd`; associated entity: `Lian Ann Transport Sdn Bhd`)
- [x] Official 3D `LAT` company logo (`public/images/lian-ann-logo.svg`, recreated with 3D black extrusion from customer name card)
- [x] SSM Registration Number (`28139-T`)
- [ ] Confirm production domain for this site (`malaysiaforkliftrental.com` vs dedicated subdomain via `NEXT_PUBLIC_SITE_URL`)
- [ ] Official social media links, if any
- [x] Verified PDPA contact emails (`eliasping72@lianann.com`, `hi@malaysiaforkliftrental.com`)

## 2. Historical & Fleet Verification (`src/data/company.ts`, `src/app/about-us/page.tsx`)
- [ ] Confirm exact establishment year and factual founding history (verify claim regarding origins dating back to the Japanese occupation period before removing the verification disclaimer)
- [ ] Confirm exact current fleet count statement (`100+ Fleet Units`)
- [ ] Confirm any genuine safety, operator or operational accreditations (only add if documented proof exists)

## 3. Contact Directory & Office Details (`src/data/company.ts`, `src/app/contact-us/page.tsx`)
- [x] Verified primary contact (`Elias Ping`), Mobile/WhatsApp (`+60 17-374 6886`), Office lines (`03-3372 4635 / 36`, `03-3371 7666`), Fax (`03-3372 4634`), and Emails (`eliasping72@lianann.com`, `hi@malaysiaforkliftrental.com`)
- [x] Verified full Shah Alam yard & office address (`Lot 6411 & 6667, Jln. Dato Mohd Sidin, Kg. Bukit Badak, Seksyen 36, 40470 Shah Alam, Selangor Darul Ehsan, Malaysia`) and Google Maps link
- [ ] Confirm whether separate direct coordinator names exist for Storage & Warehousing or Office Administration
- [ ] Verified weekday, Saturday, and Sunday/public holiday operating hours (`COMPANY_INFO.operatingHours`)

## 4. Forklift Specifications (`src/data/equipment.ts`)
Verified from `https://lianann.antbuildz.com/`: Fuel type (`Diesel`), 10T (`TCM FD100Z / FD100Z8`), and 15T+ (`TCM FD150S-3`, plus `Hyster H16.00XL`, `Komatsu FD160E-6`, `TCM FD230-2`). Remaining specs to verify per capacity (**6 Ton**, **8 Ton**, **10 Ton**, **15 Ton**):
- [ ] Confirm exact 6T and 8T make(s) and model code(s)
- [ ] Load centre (`600 mm` / `900 mm` etc.)
- [ ] Maximum lifting height (mm / m)
- [ ] Mast type (2-stage, 3-stage, etc.)
- [ ] Fork dimensions (length × width × thickness)
- [ ] Overall equipment dimensions (L × W × H)

## 5. Transportation & Warehousing Details (`src/data/services.ts`, `src/app/storage-warehousing/page.tsx`)
- [ ] Confirm trailer, low-bed trailer and lorry crane payload capacities, deck lengths and crane reach
- [ ] Confirm exact warehouse/storage location(s), covered vs open-yard area, floor loading, bay access and site security arrangements
- [ ] Confirm whether extended geographical areas (`Nilai`, `Seremban`, `Negeri Sembilan`) are actively serviced

## 6. Genuine Company Photography (`src/data/media.ts`, `public/images/`)
- [x] 9 genuine yard, fleet, low-bed trailer, lorry crane, workshop and office photographs integrated and 4K-mastered
- [ ] Optional: replace the 4 illustrative visuals (`fleet6t`, `fleet15t`, `serviceStorage`, `warehouseInterior`) if dedicated photos are taken later

## 7. Analytics & Search Console (`.env`)
- [ ] Real Google Analytics 4 Measurement ID (`NEXT_PUBLIC_GA_MEASUREMENT_ID`)
- [ ] Google Search Console verification meta token (`NEXT_PUBLIC_GSC_VERIFICATION`)
- [ ] Submit `/sitemap.xml` in Google Search Console after deployment
