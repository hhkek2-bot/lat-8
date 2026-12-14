import { CtaBanner } from "@/components/CtaBanner";
import { EquipmentDetailBlock } from "@/components/EquipmentDetailBlock";
import { FaqSection } from "@/components/FaqSection";
import { PageHeader } from "@/components/PageHeader";
import { CONTACTS, SERVICE_AREAS } from "@/data/company";
import { FORKLIFT_CATEGORIES, FORKLIFT_SELECTION_NOTE } from "@/data/equipment";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/data/seo";
import { FORKLIFT_FAQS } from "@/data/services";

export const metadata = buildPageMetadata("forkliftRental");

export default function ForkliftRentalPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Forklift Rental", path: "/forklift-rental" },
  ]);

  const serviceJsonLd = buildServiceJsonLd({
    name: "Forklift Rental in Selangor (2T–23T)",
    serviceType: "Industrial Forklift Rental & Machinery Shifting",
    description:
      "Daily and monthly rental of 2T–5T, 6T, 8T, 10T, 15T, 18T and 23T forklifts for machinery shifting and factory moving across Selangor and the Klang Valley.",
    path: "/forklift-rental/",
  });

  const faqJsonLd = buildFaqJsonLd(FORKLIFT_FAQS);

  return (
    <>
      <PageHeader
        title="Forklift Rental in Selangor (2T–23T)"
        description="Full forklift fleet from 2 tonnes onward up to 23 tonnes—covering 2T–5T, 6T, 8T, 10T, 15T, 18T and 23T units for daily, weekly and monthly machinery shifting across Selangor and the Klang Valley."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Forklift Rental" },
        ]}
        contact={CONTACTS.forklift}
        whatsappLabel="Enquire About Forklift Rental"
        location="forklift_page_header"
      />

      <section className="border-b border-slate-200 bg-stone-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 text-[15px]">
            <span className="font-semibold text-slate-700">Jump to:</span>
            {FORKLIFT_CATEGORIES.map((unit) => (
              <a
                key={unit.id}
                href={`#${unit.slug}`}
                className="font-bold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
              >
                {unit.title}
              </a>
            ))}
          </div>
          <p className="text-[13px] font-medium text-slate-600">
            Daily, Weekly &amp; Monthly Rental · Transport Coordination Available
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-slate-200 pb-12 md:grid-cols-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950">
                Daily &amp; Weekly Shifting
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                Suitable for factory machine shifting, equipment moving, container unstuffing and
                scheduled maintenance shutdowns.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950">
                Monthly &amp; Ongoing Rental
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                Consistent 2T–23T capacity coverage for manufacturing plants, warehouses, timber
                depots and logistics hubs without capital outlay.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950">
                Special &amp; Container-Entry Options
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                Delivery via our low-bed fleet across{" "}
                {SERVICE_AREAS.primaryAreas.slice(0, 6).join(", ")} and wider Selangor—plus
                low-clearance container-entry units, long-fork (72&quot;) attachments and 20-ft
                high-lift units upon enquiry.
              </p>
            </div>
          </div>

          <p className="mt-8 border-l-2 border-[#DC251D] pl-4 text-[15px] leading-relaxed text-slate-800">
            <strong className="text-slate-950">Important Selection Guidance:</strong>{" "}
            {FORKLIFT_SELECTION_NOTE} Please share your actual load weight, dimensions and required
            lifting height when enquiring so our team can confirm the appropriate machine.
          </p>

          <div className="mt-12 space-y-12">
            {FORKLIFT_CATEGORIES.map((unit) => (
              <EquipmentDetailBlock key={unit.id} unit={unit} />
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        heading="Forklift Rental Questions"
        intro="Direct answers on capacities, rental periods, sizing requirements and delivery coverage across Selangor and the Klang Valley."
        items={FORKLIFT_FAQS}
      />

      <CtaBanner
        heading="Need a 2T to 23T Forklift on Site?"
        description="Message or call our team with your load weight, dimensions, site location and preferred moving dates."
        contact={CONTACTS.forklift}
        whatsappLabel="Enquire About Forklift Rental"
        location="forklift_page_cta"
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
