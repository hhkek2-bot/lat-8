import { PhoneLink } from "@/components/ContactActions";
import { PageHeader } from "@/components/PageHeader";
import { COMPANY_INFO, CONTACTS, SERVICE_AREAS } from "@/data/company";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/data/seo";

export const metadata = buildPageMetadata("contact");

export default function ContactUsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact-us" },
  ]);

  return (
    <>
      <PageHeader
        title="Contact Us"
        description="WhatsApp, call or email our Shah Alam team directly for forklift rental, transportation or storage enquiries."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        contact={CONTACTS.forklift}
        whatsappLabel="WhatsApp +60 17-374 6886"
        location="contact_page_header"
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                Direct Contact &amp; Registered Office
              </h2>
              <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-[15px]">
                <div className="py-3.5">
                  <dt className="font-semibold text-slate-600">WhatsApp &amp; Mobile</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-4 font-semibold text-slate-950 tabular-nums">
                    <PhoneLink
                      contact={CONTACTS.forklift}
                      location="contact_page_direct"
                      label={COMPANY_INFO.generalPhoneDisplay}
                      variant="inline"
                    />
                    <a
                      href={`https://wa.me/${CONTACTS.forklift.whatsappNumber}?text=${encodeURIComponent(CONTACTS.forklift.whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-red-700 underline underline-offset-4 hover:text-red-800"
                    >
                      Open WhatsApp
                    </a>
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-semibold text-slate-600">Office Telephone &amp; Fax</dt>
                  <dd className="mt-1 space-y-1 font-medium text-slate-950 tabular-nums">
                    <p className="flex flex-wrap gap-x-4 gap-y-1">
                      {COMPANY_INFO.officePhones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="underline underline-offset-4 hover:text-red-700"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </p>
                    <p className="text-slate-700">Fax: {COMPANY_INFO.faxDisplay}</p>
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-semibold text-slate-600">Email</dt>
                  <dd className="mt-1 space-y-1 font-medium text-slate-950">
                    <p>
                      <a
                        href={`mailto:${COMPANY_INFO.generalEmail}`}
                        className="underline underline-offset-4 hover:text-red-700"
                      >
                        {COMPANY_INFO.generalEmail}
                      </a>
                    </p>
                    <p>
                      <a
                        href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                        className="underline underline-offset-4 hover:text-red-700"
                      >
                        {COMPANY_INFO.secondaryEmail}
                      </a>
                    </p>
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-semibold text-slate-600">Registered Company Name</dt>
                  <dd className="mt-1 font-bold text-slate-950">
                    {COMPANY_INFO.legalName} ({COMPANY_INFO.registrationNo})
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-semibold text-slate-600">Company &amp; Yard Address</dt>
                  <dd className="mt-1 font-medium text-slate-950">{COMPANY_INFO.address.full}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-semibold text-slate-600">Operating Hours</dt>
                  <dd className="mt-1 space-y-1 text-slate-800">
                    <p>{COMPANY_INFO.operatingHours.weekdays}</p>
                    <p>{COMPANY_INFO.operatingHours.saturday}</p>
                    <p>{COMPANY_INFO.operatingHours.sunday}</p>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                Yard Location &amp; Service Coverage
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-800">
                Our main operations yard and office are located at{" "}
                <strong className="text-slate-950">{COMPANY_INFO.address.full}</strong>, providing
                direct access to Shah Alam, Klang, Subang, Puchong and the wider Klang Valley.
              </p>
              <div className="mt-4">
                <a
                  href={COMPANY_INFO.address.googleMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-bold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
                >
                  Open Shah Alam Yard in Google Maps &rarr;
                </a>
              </div>
              <div className="mt-8 border-t border-slate-200 pt-5">
                <p className="text-base font-bold text-slate-950">
                  {SERVICE_AREAS.coverageStatement}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                  Primary corridors: {SERVICE_AREAS.primaryAreas.join(", ")}.
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  {SERVICE_AREAS.extendedNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
