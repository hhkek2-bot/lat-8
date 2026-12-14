import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EmailLink, PhoneLink } from "@/components/ContactActions";
import { MediaSlot } from "@/components/MediaSlot";
import { COMPANY_INFO, CONTACTS, SERVICE_AREAS } from "@/data/company";
import { MEDIA_ASSETS } from "@/data/media";
import { buildFaqJsonLd } from "@/data/seo";
import { localizedContent, type SupportedLocale } from "@/data/translations";

export function LocalizedLandingPage({ locale }: { locale: SupportedLocale }) {
  const t = localizedContent[locale];
  const faqJsonLd = buildFaqJsonLd(t.forkliftPage.faqs);

  return (
    <div lang={t.htmlLang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden border-b border-slate-200 bg-slate-950 text-white sm:min-h-[580px] lg:min-h-[640px]">
        <Image
          src={MEDIA_ASSETS.heroFleet.src}
          alt={MEDIA_ASSETS.heroFleet.alt}
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-950/35 lg:bg-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[3.25rem]">
              {t.hero.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-100 sm:text-lg">
              {t.hero.subtitle}
            </p>
            <p className="mt-4 text-base font-bold tracking-wide text-red-400">
              {t.hero.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={t.whatsappForkliftHref}
                target="_blank"
                rel="noopener noreferrer"
                data-ga-location={`home_hero_${locale}`}
                data-ga-department="Forklift Rental"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#DC251D] px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-red-700"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.webstore.url}
                target="_blank"
                rel="noopener noreferrer"
                data-ga-location={`home_hero_${locale}`}
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-white underline underline-offset-4 hover:text-red-300"
              >
                <span>{t.hero.storeCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#our-services"
                className="text-[15px] font-semibold text-slate-200 underline-offset-4 hover:text-white hover:underline"
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Company Strength */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {t.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-slate-950 sm:text-4xl tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-bold text-red-700">{stat.label}</p>
                <p className="mt-0.5 text-sm text-slate-600">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section id="our-services" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-[2.375rem]">
              {t.servicesSection.heading}
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-700 sm:text-[17px]">
              {t.servicesSection.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
            {t.servicesSection.items.map((service) => (
              <article key={service.id} className="flex flex-col">
                <MediaSlot assetKey={service.mediaKey} aspectClassName="aspect-[4/3]" />
                <div className="mt-5 flex flex-1 flex-col">
                  <h3 className="font-display text-2xl font-bold text-slate-950">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-slate-700">
                    {service.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-3.5 text-[15px] font-semibold">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 text-slate-950 underline-offset-4 hover:text-red-700 hover:underline"
                    >
                      <span>{service.linkLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={service.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ga-location={`home_service_${locale}`}
                      className="text-slate-800 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
                    >
                      {service.whatsappLabel}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Forklift Fleet (2T–23T) */}
      <section className="border-t border-slate-200 bg-stone-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-[2.375rem]">
                {t.fleetSection.heading}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-700 sm:text-[17px]">
                {t.fleetSection.subtitle}
              </p>
            </div>
            <Link
              href={t.forkliftPath}
              className="inline-flex items-center gap-1.5 text-[15px] font-bold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
            >
              <span>{t.fleetSection.viewAllLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
            {t.units.map((unit) => (
              <article key={unit.id} className="flex flex-col">
                <div className="mb-2 flex items-baseline justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-red-700">
                    {unit.tonnageAbove}
                  </span>
                  <span className="text-sm font-bold text-slate-900 tabular-nums">
                    {unit.ratedCapacity}
                  </span>
                </div>
                <MediaSlot assetKey={unit.mediaKey} aspectClassName="aspect-[4/3]" />
                <div className="mt-4 flex flex-1 flex-col">
                  <h3 className="font-display text-2xl font-bold text-slate-950">
                    {unit.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-700">
                    {unit.summary}
                  </p>
                  <div className="mt-4 flex items-center gap-5 border-t border-slate-200 pt-3.5 text-[15px] font-semibold">
                    <a
                      href={unit.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ga-location={`home_fleet_${locale}`}
                      data-ga-department="Forklift Rental"
                      className="text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
                    >
                      {unit.enquireLabel}
                    </a>
                    <Link
                      href={`${t.forkliftPath}#${unit.slug}`}
                      className="text-slate-700 underline-offset-4 hover:text-slate-950 hover:underline"
                    >
                      {t.fleetSection.specsLabel}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <MediaSlot assetKey="aboutHeritage" aspectClassName="aspect-[4/3]" />
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-[2.375rem]">
              {t.heritageSection.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              {t.heritageSection.body}
            </p>
            <div className="mt-6">
              <Link
                href="/about-us/"
                className="inline-flex items-center gap-1.5 text-[15px] font-bold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
              >
                <span>{t.heritageSection.linkLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Areas We Serve */}
      <section className="border-t border-slate-200 bg-stone-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-[2.375rem]">
                {t.coverageSection.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-800 sm:text-[17px]">
                {t.coverageSection.statement}
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-700">
                {t.coverageSection.extendedNote}
              </p>
            </div>

            <div className="border-t border-slate-300 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-base font-bold text-slate-950">
                {t.coverageSection.primaryHeadline}
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] font-medium text-slate-800 sm:grid-cols-3">
                {SERVICE_AREAS.primaryAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Directly */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-[2.375rem]">
                {t.contactSection.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-[17px]">
                {t.contactSection.body}
              </p>
              <div className="mt-6">
                <Link
                  href="/contact-us/"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#DC251D] px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-red-700"
                >
                  <span>{t.contactSection.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <dl className="divide-y divide-slate-200 border-y border-slate-200 text-[15px] lg:col-span-7">
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt className="font-semibold text-slate-600">{t.contactSection.whatsappTitle}</dt>
                <dd>
                  <PhoneLink
                    contact={CONTACTS.forklift}
                    location={`home_contact_${locale}`}
                    variant="inline"
                  />
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt className="font-semibold text-slate-600">{t.contactSection.officeTitle}</dt>
                <dd className="flex flex-wrap gap-x-4 gap-y-1 font-semibold text-slate-950 tabular-nums">
                  {COMPANY_INFO.officePhones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      data-ga-location={`home_office_${locale}`}
                      className="underline underline-offset-4 hover:text-red-700"
                    >
                      {phone.display}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt className="font-semibold text-slate-600">{t.contactSection.emailTitle}</dt>
                <dd className="flex flex-col items-start gap-1 sm:items-end">
                  <EmailLink contact={CONTACTS.forklift} location={`home_email_${locale}`} />
                  <EmailLink contact={CONTACTS.general} location={`home_email_${locale}`} />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
