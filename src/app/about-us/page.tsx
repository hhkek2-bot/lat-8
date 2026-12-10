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
    { name: "About Us", path: "/about-us" },
  ]);

  return (
    <>
      <PageHeader
        title={`About ${COMPANY_INFO.displayName}`}
        description="A traditional Malaysian heavy-duty forklift rental, transportation and industrial warehousing operator serving businesses across Selangor and the Klang Valley."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        contact={CONTACTS.general}
        whatsappLabel="Speak With Our Team"
        location="about_page_header"
      />

      <CompanyStatsBar />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold text-slate-950">
                Company Heritage &amp; Establishment Background
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {COMPANY_INFO.displayName} is built on long-standing operational experience in
                Malaysian industrial lifting and cargo handling. The business has a multi-generation
                history reportedly dating back to the Japanese occupation period.
              </p>
              <p className="mt-4 border-l-2 border-[#DC251D] pl-4 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-950">Historical Verification Note:</strong> Exact
                establishment year, early historical records and archival photographs are pending
                company confirmation before publication. No timeline milestones have been assumed or
                fabricated.
              </p>

              <h2 className="mt-10 font-display text-3xl font-bold text-slate-950">
                Heavy-Duty Focus: Lift. Move. Store.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                Many general equipment providers focus primarily on 2-tonne to 3-tonne warehouse
                forklifts. Our core specialisation sits above 5 tonnes—operating a fleet of more
                than 100 units including 6-tonne, 8-tonne, 10-tonne and 15-tonne forklifts.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                Alongside heavy forklift rental, we provide in-house trailer and low-bed trailer
                transportation as well as machinery and industrial goods storage. Combining lifting,
                haulage and warehousing allows factories, freight forwarders and contractors to work
                with one practical partner across Selangor and the Klang Valley.
              </p>

              <div className="mt-10 border-t border-slate-200 pt-6">
                <h3 className="font-display text-2xl font-bold text-slate-950">
                  Who We Work With
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                  Our fleet and operations team support industrial and commercial businesses across{" "}
                  {SERVICE_AREAS.primaryAreas.join(", ")}:
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 text-[15px] text-slate-800 sm:grid-cols-2">
                  <li>&mdash; Manufacturing plants &amp; factories</li>
                  <li>&mdash; Logistics &amp; freight forwarding teams</li>
                  <li>&mdash; Warehousing &amp; distribution yards</li>
                  <li>&mdash; Machinery dealers &amp; importers</li>
                  <li>&mdash; Engineering &amp; M&amp;E contractors</li>
                  <li>&mdash; Construction &amp; industrial site teams</li>
                </ul>
                <div className="mt-6">
                  <Link
                    href="/forklift-rental/"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
                  >
                    <span>Explore Heavy Forklift Fleet</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <MediaSlot assetKey="aboutHeritage" aspectClassName="aspect-[4/3]" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <MediaSlot assetKey="heroFleet" aspectClassName="aspect-[3/2]" />
                <MediaSlot assetKey="workshopBay" aspectClassName="aspect-[3/2]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Work With an Established Selangor Operations Team"
        description="Speak directly with our rental, transport or warehousing coordinator to confirm availability for your upcoming schedule."
        contact={CONTACTS.forklift}
        whatsappLabel="WhatsApp Our Team"
        location="about_page_cta"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
