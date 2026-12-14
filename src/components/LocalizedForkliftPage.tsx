import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { MediaSlot } from "@/components/MediaSlot";
import { PhoneLink } from "@/components/ContactActions";
import { CONTACTS, SERVICE_AREAS } from "@/data/company";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from "@/data/seo";
import { localizedContent, type SupportedLocale } from "@/data/translations";

export function LocalizedForkliftPage({ locale }: { locale: SupportedLocale }) {
  const t = localizedContent[locale];
  const fp = t.forkliftPage;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: fp.breadcrumbHome, path: t.homePath },
    { name: fp.breadcrumbCurrent, path: t.forkliftPath },
  ]);

  const serviceJsonLd = buildServiceJsonLd({
    name: fp.h1,
    serviceType: "Industrial Forklift Rental & Machinery Shifting",
    description: t.forkliftMeta.description,
    path: t.forkliftPath,
  });

  const faqJsonLd = buildFaqJsonLd(fp.faqs);

  return (
    <div lang={t.htmlLang}>
      <section className="border-b border-slate-800 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300">
              <li className="inline-flex items-center gap-1.5">
                <Link href={t.homePath} className="hover:text-red-400">
                  {fp.breadcrumbHome}
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span aria-current="page" className="text-red-400">
                  {fp.breadcrumbCurrent}
                </span>
              </li>
            </ol>
          </nav>

          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {fp.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {fp.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href={t.whatsappForkliftHref}
              target="_blank"
              rel="noopener noreferrer"
              data-ga-location={`forklift_header_${locale}`}
              data-ga-department="Forklift Rental"
              className="inline-flex items-center justify-center rounded-sm bg-[#DC251D] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-red-700"
            >
              {fp.whatsappCta}
            </a>
            <a
              href={CONTACTS.forklift.phoneHref}
              data-ga-location={`forklift_header_${locale}`}
              className="text-[15px] font-semibold text-slate-200 underline underline-offset-4 hover:text-white tabular-nums"
            >
              {fp.callPrefix} {CONTACTS.forklift.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-stone-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 text-[15px]">
            <span className="font-semibold text-slate-700">{fp.jumpToLabel}</span>
            {t.units.map((unit) => (
              <a
                key={unit.id}
                href={`#${unit.slug}`}
                className="font-bold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
              >
                {unit.title}
              </a>
            ))}
          </div>
          <p className="text-[13px] font-medium text-slate-600">{fp.termsBadge}</p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-slate-200 pb-12 md:grid-cols-3">
            {fp.highlights.map((item) => (
              <div key={item.title}>
                <h2 className="font-display text-xl font-bold text-slate-950">{item.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 space-y-16">
            {t.units.map((unit) => (
              <section
                key={unit.id}
                id={unit.slug}
                className="scroll-mt-24 border-t border-slate-200 pt-12 first:border-t-0 first:pt-0"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <MediaSlot assetKey={unit.mediaKey} aspectClassName="aspect-[4/3]" />
                    <div className="mt-6">
                      <h3 className="font-display text-lg font-bold text-slate-950">
                        {fp.applicationsHeading}
                      </h3>
                      <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-slate-800">
                        {unit.applications.map((app) => (
                          <li key={app}>&mdash; {app}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-200 pb-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                        {unit.tonnageAbove}
                      </p>
                      <h2 className="mt-1 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                        {unit.title}
                      </h2>
                      <span className="text-base font-bold text-red-700 tabular-nums">
                        {unit.ratedCapacity}
                      </span>
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-slate-800">{unit.summary}</p>

                    <table className="mt-6 w-full border-collapse text-left text-[15px]">
                      <tbody className="divide-y divide-slate-200 border-y border-slate-200">
                        <tr>
                          <th scope="row" className="w-2/5 py-3 pr-4 font-medium text-slate-600">
                            {fp.tableLabels.brand}
                          </th>
                          <td className="py-3 font-semibold text-slate-950">{unit.brand}</td>
                        </tr>
                        <tr>
                          <th scope="row" className="w-2/5 py-3 pr-4 font-medium text-slate-600">
                            {fp.tableLabels.model}
                          </th>
                          <td className="py-3 font-semibold text-slate-950">{unit.model}</td>
                        </tr>
                        <tr>
                          <th scope="row" className="w-2/5 py-3 pr-4 font-medium text-slate-600">
                            {fp.tableLabels.capacity}
                          </th>
                          <td className="py-3 font-semibold text-slate-950 tabular-nums">
                            {unit.ratedCapacity}
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="w-2/5 py-3 pr-4 font-medium text-slate-600">
                            {fp.tableLabels.loadCentre}
                          </th>
                          <td className="py-3 font-semibold text-slate-950 tabular-nums">
                            {unit.loadCentre}
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="w-2/5 py-3 pr-4 font-medium text-slate-600">
                            {fp.tableLabels.fuel}
                          </th>
                          <td className="py-3 font-semibold text-slate-950">{unit.fuelType}</td>
                        </tr>
                        <tr>
                          <th scope="row" className="w-2/5 py-3 pr-4 font-medium text-slate-600">
                            {fp.tableLabels.rental}
                          </th>
                          <td className="py-3 font-semibold text-slate-950">{unit.rentalTerms}</td>
                        </tr>
                      </tbody>
                    </table>

                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      <strong className="text-slate-950">{fp.selectionNoteLabel}</strong>{" "}
                      {fp.selectionNote}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-4 text-[15px] font-semibold">
                      <a
                        href={unit.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ga-location={`forklift_detail_${locale}`}
                        className="text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
                      >
                        {unit.enquireLabel} (WhatsApp)
                      </a>
                      <PhoneLink
                        contact={CONTACTS.forklift}
                        location={`forklift_detail_${locale}_${unit.slug}`}
                        label={CONTACTS.forklift.phoneDisplay}
                        variant="inline"
                      />
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>

          <div className="mt-14 border-t border-slate-200 pt-8 text-sm text-slate-700">
            <strong className="text-slate-950">{t.coverageSection.primaryHeadline}:</strong>{" "}
            {SERVICE_AREAS.primaryAreas.join(", ")}.
          </div>
        </div>
      </section>

      <FaqSection heading={fp.faqHeading} items={fp.faqs} />

      <CtaBanner
        heading={fp.ctaHeading}
        description={fp.ctaDescription}
        contact={CONTACTS.forklift}
        whatsappLabel={fp.whatsappCta}
        location={`forklift_cta_${locale}`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </div>
  );
}
