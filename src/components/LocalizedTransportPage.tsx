import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { MediaSlot } from "@/components/MediaSlot";
import { CONTACTS, SERVICE_AREAS } from "@/data/company";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from "@/data/seo";
import { localizedContent, type SupportedLocale } from "@/data/translations";

export function LocalizedTransportPage({ locale }: { locale: SupportedLocale }) {
  const t = localizedContent[locale];
  const tp = t.transportPage;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: tp.breadcrumbHome, path: t.homePath },
    { name: tp.breadcrumbCurrent, path: t.transportPath },
  ]);

  const serviceJsonLd = buildServiceJsonLd({
    name: tp.h1,
    serviceType: "Heavy Machinery and Industrial Equipment Transportation",
    description: t.transportMeta.description,
    path: t.transportPath,
  });

  const faqJsonLd = buildFaqJsonLd(tp.faqs);

  return (
    <div lang={t.htmlLang}>
      <section className="border-b border-slate-800 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300">
              <li className="inline-flex items-center gap-1.5">
                <Link href={t.homePath} className="hover:text-red-400">
                  {tp.breadcrumbHome}
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span aria-current="page" className="text-red-400">
                  {tp.breadcrumbCurrent}
                </span>
              </li>
            </ol>
          </nav>

          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {tp.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {tp.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href={t.whatsappTransportHref}
              target="_blank"
              rel="noopener noreferrer"
              data-ga-location={`transport_header_${locale}`}
              data-ga-department="Transportation"
              className="inline-flex items-center justify-center rounded-sm bg-[#DC251D] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-red-700"
            >
              {tp.whatsappCta}
            </a>
            <a
              href={CONTACTS.transportation.phoneHref}
              data-ga-location={`transport_header_${locale}`}
              className="text-[15px] font-semibold text-slate-200 underline underline-offset-4 hover:text-white tabular-nums"
            >
              {tp.callPrefix} {CONTACTS.transportation.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <MediaSlot assetKey="serviceTransport" priority aspectClassName="aspect-[3/2]" />
            <MediaSlot assetKey="transportLowbed" priority aspectClassName="aspect-[3/2]" />
            <MediaSlot assetKey="transportCranes" priority aspectClassName="aspect-[3/2]" />
          </div>

          <div className="mt-14 max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-slate-950">
              {tp.capabilitiesHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{tp.capabilitiesIntro}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
            {tp.categories.map((category) => (
              <article key={category.title} className="border-t border-slate-200 pt-5">
                <h3 className="font-display text-2xl font-bold text-slate-950">
                  {category.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-800">
                  {category.description}
                </p>
                <p className="mt-3 text-[13px] font-medium text-slate-600">{category.note}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 border-t border-slate-200 pt-8 text-sm text-slate-700">
            <strong className="text-slate-950">{t.coverageSection.primaryHeadline}:</strong>{" "}
            {SERVICE_AREAS.primaryAreas.join(", ")}.
          </div>
        </div>
      </section>

      <FaqSection heading={tp.faqHeading} items={tp.faqs} />

      <CtaBanner
        heading={tp.ctaHeading}
        description={tp.ctaDescription}
        contact={CONTACTS.transportation}
        whatsappLabel={tp.whatsappCta}
        location={`transport_cta_${locale}`}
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
