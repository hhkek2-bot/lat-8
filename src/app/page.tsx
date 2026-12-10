import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CompanyStatsBar } from "@/components/CompanyStatsBar";
import { EmailLink, PhoneLink, WhatsAppButton } from "@/components/ContactActions";
import { EquipmentCard } from "@/components/EquipmentCard";
import { MediaSlot } from "@/components/MediaSlot";
import { ServiceCard } from "@/components/ServiceCard";
import { COMPANY_INFO, CONTACTS, SERVICE_AREAS } from "@/data/company";
import { FORKLIFT_CATEGORIES } from "@/data/equipment";
import { MEDIA_ASSETS } from "@/data/media";
import { buildPageMetadata } from "@/data/seo";
import { CORE_SERVICES } from "@/data/services";

export const metadata = buildPageMetadata("home");

export default function HomePage() {
  return (
    <>
      {/* Section 2 — Full-Photo Hero Banner */}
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
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[3.5rem]">
              Heavy-Duty Forklift Rental &amp; Industrial Solutions
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-100 sm:text-lg">
              Heavy forklifts from 6 to 15 tonnes, low-bed trailers, lorry cranes and storage across
              Selangor and the Klang Valley.
            </p>
            <p className="mt-4 text-base font-bold tracking-wide text-red-400">
              Lift. Move. Store.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#DC251D] px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-red-700"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={COMPANY_INFO.webstore.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-white underline underline-offset-4 hover:text-red-300"
              >
                <span>Visit Online Store</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#our-services"
                className="text-[15px] font-semibold text-slate-200 underline-offset-4 hover:text-white hover:underline"
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Company Strength */}
      <CompanyStatsBar />

      {/* Section 4 — Our Services */}
      <section id="our-services" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-[2.375rem]">
              Our Services
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-700 sm:text-[17px]">
              Lifting, transport and storage under one roof in Shah Alam.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
            {CORE_SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} location="home_services" />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — Our Forklift Fleet */}
      <section className="border-t border-slate-200 bg-stone-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-[2.375rem]">
                Our Forklift Fleet
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-700 sm:text-[17px]">
                6T to 15T heavy forklifts for daily and monthly hire.
              </p>
            </div>
            <Link
              href="/forklift-rental"
              className="inline-flex items-center gap-1.5 text-[15px] font-bold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
            >
              <span>Full Specifications</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
            {FORKLIFT_CATEGORIES.map((unit) => (
              <EquipmentCard key={unit.id} unit={unit} location="home_fleet" />
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 — About Our Company */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <MediaSlot assetKey="aboutHeritage" aspectClassName="aspect-[4/3]" />
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-[2.375rem]">
              Built on Decades of Industrial Experience
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              {COMPANY_INFO.displayName} runs over 100 heavy forklifts, low loaders, lorry cranes
              and warehouse bays from our Shah Alam yard. For generations, factories, freight
              forwarders and contractors across Selangor have relied on us for dependable heavy
              lifting and direct service.
            </p>
            <div className="mt-6">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-1.5 text-[15px] font-bold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
              >
                <span>About Our Company</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — Areas We Serve */}
      <section className="border-t border-slate-200 bg-stone-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-[2.375rem]">
                Areas We Serve
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-800 sm:text-[17px]">
                {SERVICE_AREAS.coverageStatement}
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-700">
                Extended trips to {SERVICE_AREAS.extendedAreas.join(", ")} available on request.
              </p>
            </div>

            <div className="border-t border-slate-300 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-base font-bold text-slate-950">
                {SERVICE_AREAS.primaryHeadline}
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

      {/* Section 8 — Contact Us Directly */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-[2.375rem]">
                Contact Us Directly
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-[17px]">
                WhatsApp, call or email our Shah Alam team for forklift rental, transport or
                storage enquiries.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <WhatsAppButton
                  contact={CONTACTS.forklift}
                  label="WhatsApp +60 17-374 6886"
                  location="home_contact_direct"
                  variant="primary"
                />
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-1.5 text-[15px] font-bold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <dl className="divide-y divide-slate-200 border-y border-slate-200 text-[15px] lg:col-span-7">
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt className="font-semibold text-slate-600">WhatsApp &amp; Mobile</dt>
                <dd>
                  <PhoneLink
                    contact={CONTACTS.forklift}
                    location="home_contact_direct"
                    variant="inline"
                  />
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt className="font-semibold text-slate-600">Office Telephone</dt>
                <dd className="flex flex-wrap gap-x-4 gap-y-1 font-semibold text-slate-950 tabular-nums">
                  {COMPANY_INFO.officePhones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="underline underline-offset-4 hover:text-red-700"
                    >
                      {phone.display}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt className="font-semibold text-slate-600">Email</dt>
                <dd className="flex flex-col items-start gap-1 sm:items-end">
                  <EmailLink contact={CONTACTS.forklift} location="home_contact_direct" />
                  <EmailLink contact={CONTACTS.general} location="home_contact_direct" />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
