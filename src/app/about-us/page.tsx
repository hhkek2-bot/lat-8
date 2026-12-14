import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CompanyStatsBar } from "@/components/CompanyStatsBar";
import { CtaBanner } from "@/components/CtaBanner";
import { MediaSlot } from "@/components/MediaSlot";
import { PageHeader } from "@/components/PageHeader";
import { COMPANY_INFO, CONTACTS, SERVICE_AREAS } from "@/data/company";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/data/seo";

export const metadata = buildPageMetadata("about");

export default function AboutUsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us/" },
  ]);

  return (
    <>
      <PageHeader
        title={`About ${COMPANY_INFO.displayName}`}
        description="Established in 1948 in Klang and operating today from Seksyen 36, Shah Alam—delivering heavy-duty forklift rental, low loaders, lorry cranes and industrial warehousing across Selangor and the Klang Valley."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        contact={CONTACTS.general}
        whatsappLabel="WhatsApp Our Team"
        location="about_page_header"
      />

      <CompanyStatsBar />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold text-slate-950">
                Our Story: Established Since 1948
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {COMPANY_INFO.legalName} ({COMPANY_INFO.registrationNo}) traces its operating roots
                back to <strong>1948</strong> in Selangor. For nearly eight decades—starting from
                our longstanding base along Jalan Batu Tiga in Sungai Rasa, Klang—the company has
                served Malaysian manufacturers, freight forwarders, workshops and contractors with
                practical transport and heavy lifting support.
              </p>

              <h3 className="mt-8 font-display text-2xl font-bold text-slate-950">
                Built Around Specialised Lifting &amp; Transport
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                Alongside sister entity {COMPANY_INFO.sisterEntity}, Lian Ann built its reputation
                by solving jobs that ordinary 2-to-3-tonne warehouse forklifts or standard lorries
                could not handle alone:
              </p>
              <ul className="mt-4 space-y-2.5 border-l-2 border-[#DC251D] pl-4 text-[15px] leading-relaxed text-slate-800">
                <li>
                  <strong>Forklifts From 2T to 23T:</strong> Full operational lineup from 2T–5T
                  compact/standard units up through 6T, 8T, 10T, 15T, 18T and 23T heavy forklifts,
                  including low-clearance container-entry forklifts with long forks (up to 72 inches)
                  and 20-foot high-lift units for machinery shifting and factory moving.
                </li>
                <li>
                  <strong>Truck-With-Crane (TWC) Self-Loading Fleet:</strong> Combining lorry and
                  crane (lifting cargo up to 6 tonnes) so tight factories, low-ceiling workshops,
                  exhibition halls, remote sites and highland locations such as Genting Highlands,
                  Fraser&apos;s Hill and Cameron Highlands could load and unload without hiring two
                  separate contractors.
                </li>
                <li>
                  <strong>Low Loaders &amp; Industrial Moving Gear:</strong> Dedicated low-bed
                  trailers for tall and heavy plant, hydraulic tail-lift trucks, hydraulic pallet
                  trucks, roller skates, hydraulic jacks and aerial climbers.
                </li>
              </ul>

              <h3 className="mt-8 font-display text-2xl font-bold text-slate-950">
                Today: Shah Alam Yard &amp; Integrated Operations
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                From our expanded operations compound at{" "}
                <strong className="text-slate-950">{COMPANY_INFO.address.full}</strong>, we operate
                more than 100 fleet units under one roof—<strong>Lift. Move. Store.</strong>—so
                clients across {SERVICE_AREAS.primaryAreas.slice(0, 8).join(", ")} and wider
                Selangor deal with one accountable team.
              </p>

              <div className="mt-10 border-t border-slate-200 pt-6">
                <h3 className="font-display text-2xl font-bold text-slate-950">
                  Who We Work With
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 text-[15px] text-slate-800 sm:grid-cols-2">
                  <li>&mdash; Manufacturing plants &amp; factories</li>
                  <li>&mdash; Logistics &amp; freight forwarding teams</li>
                  <li>&mdash; Warehousing &amp; distribution yards</li>
                  <li>&mdash; Machinery dealers &amp; importers</li>
                  <li>&mdash; Engineering &amp; M&amp;E contractors</li>
                  <li>&mdash; Construction &amp; industrial site teams</li>
                </ul>
                <div className="mt-6 flex flex-wrap gap-6">
                  <Link
                    href="/forklift-rental/"
                    className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
                  >
                    <span>Explore Heavy Forklift Fleet</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/blog/lian-ann-transport-story-since-1948/"
                    className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-slate-800 underline underline-offset-4 hover:text-red-700"
                  >
                    <span>Read Our 1948 Heritage Story</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <MediaSlot assetKey="aboutHeritage" aspectClassName="aspect-[4/3]" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <MediaSlot assetKey="heroFleet" aspectClassName="aspect-[3/2]" />
                <MediaSlot assetKey="yardOfficeForklift" aspectClassName="aspect-[3/2]" />
                <MediaSlot assetKey="fleet12t" aspectClassName="aspect-[4/3]" />
                <MediaSlot assetKey="transportCranes" aspectClassName="aspect-[3/2]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Work With an Established Selangor Operations Team"
        description="Speak directly with our team to confirm forklift availability, low-bed haulage or storage space."
        contact={CONTACTS.forklift}
        whatsappLabel="WhatsApp +60 17-374 6886"
        location="about_page_cta"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
