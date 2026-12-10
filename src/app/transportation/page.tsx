import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { MediaSlot } from "@/components/MediaSlot";
import { PageHeader } from "@/components/PageHeader";
import { CONTACTS, SERVICE_AREAS } from "@/data/company";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/data/seo";
import { TRANSPORTATION_CATEGORIES, TRANSPORTATION_FAQS } from "@/data/services";

export const metadata = buildPageMetadata("transportation");

export default function TransportationPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Transportation", path: "/transportation" },
  ]);

  const serviceJsonLd = buildServiceJsonLd({
    name: "Trailer & Low-Bed Transportation Services in Selangor",
    serviceType: "Heavy Machinery and Industrial Equipment Transportation",
    description:
      "Trailer and low-bed trailer haulage for heavy machinery, industrial equipment and cargo across Selangor and the Klang Valley.",
    path: "/transportation",
  });

  const faqJsonLd = buildFaqJsonLd(TRANSPORTATION_FAQS);

  return (
    <>
      <PageHeader
        title="Trailer & Low-Bed Transportation Services"
        description="Dedicated road haulage for heavy machinery, industrial equipment, forklifts and bulk factory cargo across Selangor and the Klang Valley."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Transportation" },
        ]}
        contact={CONTACTS.transportation}
        whatsappLabel="Contact Our Transportation Team"
        location="transportation_page_header"
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <MediaSlot assetKey="serviceTransport" priority aspectClassName="aspect-[3/2]" />
            <MediaSlot assetKey="transportLowbed" priority aspectClassName="aspect-[3/2]" />
            <MediaSlot assetKey="transportCranes" priority aspectClassName="aspect-[3/2]" />
          </div>

          <div className="mt-14 max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-slate-950">
              Transportation Capabilities
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Moving heavy equipment requires matching the right trailer deck and payload capacity
              to the cargo dimensions and site access. Vehicle payload ratings and deck dimensions
              are confirmed directly by our dispatch team before scheduling.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
            {TRANSPORTATION_CATEGORIES.map((category) => (
              <article key={category.title} className="border-t border-slate-200 pt-5">
                <h3 className="font-display text-2xl font-bold text-slate-950">
                  {category.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-800">
                  {category.description}
                </p>
                <p className="mt-3 text-[13px] font-medium text-slate-600">
                  {category.specsNote}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 border-t border-slate-200 pt-10">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                  Combined Forklift &amp; Trailer Coordination
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  Because we run both heavy-duty forklifts (6T–15T) and trailer haulage in-house,
                  we can coordinate machine loading at origin, low-bed transport across{" "}
                  {SERVICE_AREAS.primaryAreas.slice(0, 5).join(", ")} and unloading at destination
                  under a single schedule—reducing site waiting time between separate contractors.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  href="/forklift-rental/"
                  className="inline-flex items-center gap-1.5 text-[15px] font-bold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
                >
                  <span>View Forklift Fleet</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        heading="Transportation Questions"
        items={TRANSPORTATION_FAQS}
      />

      <CtaBanner
        heading="Schedule a Trailer or Low-Bed Move"
        description="Send pickup and drop-off locations, cargo dimensions and approximate weight to our Transportation desk."
        contact={CONTACTS.transportation}
        whatsappLabel="Contact Our Transportation Team"
        location="transportation_page_cta"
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
    </>
  );
}
