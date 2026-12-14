import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { MediaSlot } from "@/components/MediaSlot";
import { PageHeader } from "@/components/PageHeader";
import { COMPANY_INFO, CONTACTS } from "@/data/company";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/data/seo";
import { STORAGE_CAPABILITIES, STORAGE_FAQS } from "@/data/services";

export const metadata = buildPageMetadata("storageWarehousing");

export default function StorageWarehousingPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Storage & Warehousing", path: "/storage-warehousing" },
  ]);

  const serviceJsonLd = buildServiceJsonLd({
    name: "Industrial Storage & Warehousing Solutions in Selangor",
    serviceType: "Industrial Machinery Storage and Warehousing",
    description:
      "Short-term and long-term machinery storage, equipment holding and industrial goods warehousing in Selangor with forklift loading support.",
    path: "/storage-warehousing",
  });

  const faqJsonLd = buildFaqJsonLd(STORAGE_FAQS);

  return (
    <>
      <PageHeader
        title="Industrial Storage & Warehousing Solutions"
        description="Practical storage and warehousing support for industrial machinery, contractor equipment and heavy commercial goods in Selangor, backed by forklift handling and transport coordination."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Storage & Warehousing" },
        ]}
        contact={CONTACTS.storage}
        whatsappLabel="Enquire About Storage & Warehousing"
        location="storage_page_header"
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <MediaSlot assetKey="serviceStorage" priority aspectClassName="aspect-[3/2]" />
            <MediaSlot assetKey="warehouseInterior" priority aspectClassName="aspect-[3/2]" />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-bold text-slate-950">
                Storage &amp; Handling Scope
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Industrial cargo and machinery often arrive before a factory floor is ready or
                require temporary staging during plant relocation and installation. Our storage
                service pairs space allocation with forklift shifting and road haulage.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {STORAGE_CAPABILITIES.map((item) => (
                  <article key={item.title} className="border-t border-slate-200 pt-4">
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="border-t border-slate-200 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Yard &amp; Storage Overview
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                Storage allocation and handling requirements are confirmed directly by our Shah Alam
                operations desk based on cargo footprint and duration:
              </p>

              <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-[15px]">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-medium text-slate-600">Location</dt>
                  <dd className="text-right font-medium text-slate-900">
                    {COMPANY_INFO.address.town}, {COMPANY_INFO.address.state}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-medium text-slate-600">Warehouse &amp; Yard</dt>
                  <dd className="text-right font-medium text-slate-900">
                    Lot 6411 &amp; 6667 compound (allocated by cargo footprint)
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-medium text-slate-600">Storage Options</dt>
                  <dd className="text-right font-medium text-slate-900">
                    Covered bay &amp; open-yard holding (subject to availability)
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-medium text-slate-600">Handling &amp; Access</dt>
                  <dd className="text-right font-medium text-slate-900">
                    2T–23T forklift &amp; low-bed trailer access
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-medium text-slate-600">Yard Access</dt>
                  <dd className="text-right font-medium text-slate-900">
                    Gated industrial yard (scheduled with operations desk)
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <Link
                  href="/transportation/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
                >
                  <span>Need transport into or out of storage?</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FaqSection
        heading="Storage & Warehousing Questions"
        items={STORAGE_FAQS}
      />

      <CtaBanner
        heading="Discuss Your Storage Requirements"
        description="Share your cargo footprint, approximate weight, storage duration and handling needs with our warehousing team."
        contact={CONTACTS.storage}
        whatsappLabel="Enquire About Storage & Warehousing"
        location="storage_page_cta"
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
