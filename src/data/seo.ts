import type { Metadata } from "next";
import { COMPANY_INFO, CONTACTS, SERVICE_AREAS, SITE_URL } from "./company";
import type { FAQItem } from "./services";

export type PageKey =
  | "home"
  | "about"
  | "forkliftRental"
  | "transportation"
  | "storageWarehousing"
  | "contact"
  | "privacy";

interface PageSEOConfig {
  path: string;
  title: string;
  description: string;
  keywords: string[];
}

export const PAGE_SEO: Record<PageKey, PageSEOConfig> = {
  home: {
    path: "/",
    title: `Heavy-Duty Forklift Rental & Industrial Logistics Selangor | ${COMPANY_INFO.displayName}`,
    description:
      "Heavy-duty forklift rental (6T, 8T, 10T, 15T), trailer & low-bed transportation, and industrial storage & warehousing across Selangor and the Klang Valley.",
    keywords: [
      "heavy-duty forklift rental Selangor",
      "forklift rental Klang Valley",
      "6 ton forklift rental",
      "15 ton forklift rental",
      "low-bed trailer Selangor",
      "industrial warehousing Selangor",
    ],
  },
  about: {
    path: "/about-us/",
    title: `About Us | Established Heavy Forklift & Logistics Specialist | ${COMPANY_INFO.displayName}`,
    description:
      "Long-established Malaysian heavy-duty forklift rental, trailer transportation and warehousing operator with 100+ fleet units serving Selangor and the Klang Valley.",
    keywords: [
      "industrial forklift company Selangor",
      "heavy equipment rental Klang Valley",
      "forklift fleet 100 units Malaysia",
    ],
  },
  forkliftRental: {
    path: "/forklift-rental/",
    title: `Heavy-Duty Forklift Rental in Selangor (6T–15T) | ${COMPANY_INFO.displayName}`,
    description:
      "Rent 6T, 8T, 10T and 15T heavy-duty forklifts on daily or monthly terms in Shah Alam, Klang, Port Klang, Subang, Puchong and across Selangor.",
    keywords: [
      "heavy-duty forklift rental Selangor",
      "forklift rental Shah Alam",
      "forklift rental Klang",
      "forklift rental Port Klang",
      "6 ton forklift rental",
      "8 ton forklift rental",
      "10 ton forklift rental",
      "15 ton forklift rental",
      "daily forklift rental",
      "monthly forklift rental",
    ],
  },
  transportation: {
    path: "/transportation/",
    title: `Trailer & Low-Bed Transportation Services Selangor | ${COMPANY_INFO.displayName}`,
    description:
      "Trailer and low-bed trailer haulage for heavy machinery, industrial equipment and cargo in Selangor and Klang Valley. Direct WhatsApp and telephone dispatch.",
    keywords: [
      "low-bed trailer Selangor",
      "heavy machinery transportation Selangor",
      "trailer transport Klang Valley",
      "industrial equipment haulage Port Klang",
    ],
  },
  storageWarehousing: {
    path: "/storage-warehousing/",
    title: `Industrial Storage & Warehousing Solutions Selangor | ${COMPANY_INFO.displayName}`,
    description:
      "Short-term and long-term machinery storage, equipment holding and industrial warehousing in Selangor with heavy forklift loading and transport coordination.",
    keywords: [
      "industrial machinery storage Selangor",
      "warehousing services Selangor",
      "heavy equipment storage Klang Valley",
    ],
  },
  contact: {
    path: "/contact-us/",
    title: `Contact Us | Direct WhatsApp & Telephone Enquiries | ${COMPANY_INFO.displayName}`,
    description:
      "Speak directly with our Forklift Rental, Transportation or Storage & Warehousing desk via WhatsApp or telephone. Serving Selangor and the Klang Valley.",
    keywords: [
      "forklift rental contact Selangor",
      "low-bed trailer contact Klang Valley",
      "machinery storage enquiry Selangor",
    ],
  },
  privacy: {
    path: "/privacy-policy/",
    title: `Privacy Policy | ${COMPANY_INFO.displayName}`,
    description: `Privacy notice and personal data handling guidelines for ${COMPANY_INFO.displayName}.`,
    keywords: ["privacy policy"],
  },
};

export function buildPageMetadata(key: PageKey): Metadata {
  const cfg = PAGE_SEO[key];
  const canonicalUrl = cfg.path === "/" ? SITE_URL : `${SITE_URL}${cfg.path}`;

  return {
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: cfg.title,
      description: cfg.description,
      url: canonicalUrl,
      siteName: COMPANY_INFO.displayName,
      locale: "en_MY",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: cfg.title,
      description: cfg.description,
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY_INFO.displayName,
    legalName: COMPANY_INFO.legalName,
    description:
      "Traditional Malaysian industrial equipment rental and logistics company specialising in heavy-duty forklifts above 5 tonnes (6T, 8T, 10T, 15T), trailer and low-bed transportation, and industrial warehousing across Selangor and the Klang Valley.",
    url: SITE_URL,
    telephone: CONTACTS.general.phoneDisplay,
    email: COMPANY_INFO.generalEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_INFO.address.street,
      addressLocality: COMPANY_INFO.address.town,
      postalCode: COMPANY_INFO.address.postcode,
      addressRegion: COMPANY_INFO.address.state,
      addressCountry: "MY",
    },
    areaServed: SERVICE_AREAS.primaryAreas.map((area) => ({
      "@type": "Place",
      name: `${area}, Malaysia`,
    })),
    sameAs: [COMPANY_INFO.webstoreUrl],
    knowsAbout: [
      "Heavy-Duty Forklift Rental (6T–15T)",
      "Daily and Monthly Forklift Rental",
      "Trailer Transportation",
      "Low-Bed Trailer Transportation",
      "Industrial Machinery Storage and Warehousing",
    ],
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildServiceJsonLd(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: `${SITE_URL}${params.path}`,
    provider: {
      "@type": "LocalBusiness",
      name: COMPANY_INFO.displayName,
      url: SITE_URL,
    },
    areaServed: SERVICE_AREAS.primaryAreas.map((area) => ({
      "@type": "Place",
      name: `${area}, Selangor`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
