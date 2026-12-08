import { ContactCard } from "@/components/ContactCard";
import { PageHeader } from "@/components/PageHeader";
import { COMPANY_INFO, CONTACT_LIST, CONTACTS, SERVICE_AREAS } from "@/data/company";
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
        description="Speak directly with Elias Ping or our Shah Alam office desk by telephone or WhatsApp. No mandatory enquiry forms."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        contact={CONTACTS.forklift}
        whatsappLabel="WhatsApp Elias Ping"
        location="contact_page_header"
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-slate-950">
              Direct Department Contacts
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-700">
              Select the service you require below to call or open a prefilled WhatsApp message
              directly with our coordinator.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
            {CONTACT_LIST.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                location="contact_page_cards"
              />
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-12 border-t border-slate-200 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Registered Office, Telephone &amp; Hours
              </h2>
              <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-[15px]">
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
                  <dt className="font-semibold text-slate-600">Direct Mobile / WhatsApp</dt>
                  <dd className="mt-1 font-medium text-slate-950 tabular-nums">
                    <a
                      href={COMPANY_INFO.generalPhoneHref}
                      className="underline underline-offset-4 hover:text-red-700"
                    >
                      {COMPANY_INFO.generalPhoneDisplay}
                    </a>{" "}
                    ({COMPANY_INFO.primaryContactName})
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-semibold text-slate-600">Office Telephone &amp; Fax</dt>
                  <dd className="mt-1 space-y-1 font-medium text-slate-950 tabular-nums">
                    <p className="flex flex-wrap gap-x-3 gap-y-1">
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
                  <dt className="font-semibold text-slate-600">Email &amp; Web</dt>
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
                    <p className="text-slate-700">{COMPANY_INFO.websiteDisplay}</p>
                  </dd>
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
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Yard Location &amp; Service Coverage
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-800">
                Our main operations yard and office are located at{" "}
                <strong className="text-slate-950">{COMPANY_INFO.address.full}</strong>, providing
                direct access to Shah Alam, Klang, Port Klang and the wider Klang Valley.
              </p>
              <div className="mt-5">
                <a
                  href={COMPANY_INFO.address.googleMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-sm bg-slate-950 px-4 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Open Shah Alam Yard in Google Maps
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
