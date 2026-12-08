import { PageHeader } from "@/components/PageHeader";
import { COMPANY_INFO } from "@/data/company";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/data/seo";

export const metadata = buildPageMetadata("privacy");

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description={`Personal data and website analytics notice for ${COMPANY_INFO.legalName}.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        location="privacy_page_header"
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-slate-700 sm:px-6 sm:text-base lg:px-8">
          <p className="border-l-2 border-[#DC251D] pl-4 text-sm text-slate-800">
            <strong>Pre-Launch Notice:</strong> Update this policy with the verified company legal
            name, registration number and designated PDPA contact email prior to public launch.
          </p>

          <h2 className="font-display text-2xl font-bold text-slate-950">
            1. Information You Share Directly
          </h2>
          <p>
            When you contact {COMPANY_INFO.legalName} via telephone, WhatsApp or email, any
            business contact details, site addresses, load requirements or project information you
            provide are used solely to respond to your forklift rental, transportation or storage
            enquiry.
          </p>

          <h2 className="font-display text-2xl font-bold text-slate-950">
            2. Website Analytics
          </h2>
          <p>
            If website analytics (such as Google Analytics 4) are enabled on this site, analytics
            scripts run only after you provide consent. We track aggregate page usage and enquiry
            button clicks (such as WhatsApp or telephone link interactions) to understand service
            demand and improve site usability.
          </p>

          <h2 className="font-display text-2xl font-bold text-slate-950">
            3. Contact for Data Enquiries
          </h2>
          <p>
            For questions regarding personal data under Malaysia&apos;s Personal Data Protection Act
            2010 (PDPA), please contact {COMPANY_INFO.generalEmail}.
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
