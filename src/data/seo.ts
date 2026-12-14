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
    title: `Forklift Rental (2T–23T) & Machinery Moving Selangor | ${COMPANY_INFO.displayName}`,
    description:
      "Forklift rental from 2T to 23T (including 6T, 8T, 10T, 15T, 18T & 23T), machinery shifting, low-bed transport, lorry cranes and warehousing across Selangor and Klang Valley.",
    keywords: [
      "forklift rental Selangor",
      "heavy-duty forklift rental Klang Valley",
      "machinery shifting Selangor",
      "18 ton forklift rental",
      "23 ton forklift rental",
      "low-bed trailer Selangor",
      "industrial warehousing Selangor",
    ],
  },
  about: {
    path: "/about-us/",
    title: `About Us (Since 1948) | Heavy Forklift & Logistics | ${COMPANY_INFO.displayName}`,
    description:
      "Established since 1948 in Selangor. Operating 100+ forklifts (2T–23T), low loaders, lorry cranes and warehousing from Seksyen 36, Shah Alam.",
    keywords: [
      "Lian Ann Transport 1948",
      "industrial forklift company Selangor",
      "machinery moving specialist Klang Valley",
    ],
  },
  forkliftRental: {
    path: "/forklift-rental/",
    title: `Forklift Rental in Selangor (2T–23T) | ${COMPANY_INFO.displayName}`,
    description:
      "Rent 2T–5T, 6T, 8T, 10T, 15T, 18T and 23T forklifts for daily or monthly machinery shifting and factory moving in Shah Alam, Klang, Subang, Puchong and across Selangor.",
    keywords: [
      "forklift rental Selangor",
      "forklift rental Shah Alam",
      "forklift rental Klang",
      "2 ton forklift rental",
      "6 ton forklift rental",
      "8 ton forklift rental",
      "10 ton forklift rental",
      "15 ton forklift rental",
      "18 ton forklift rental",
      "23 ton forklift rental",
      "machinery shifting forklift Selangor",
      "daily forklift rental",
      "monthly forklift rental",
    ],
  },
  transportation: {
    path: "/transportation/",
    title: `Trailer, Low-Bed & Lorry Crane Transport Selangor | ${COMPANY_INFO.displayName}`,
    description:
      "Low loader, trailer and truck-with-crane haulage for machinery shifting, factory moving and industrial equipment across Selangor and the Klang Valley.",
    keywords: [
      "low-bed trailer Selangor",
      "heavy machinery transportation Selangor",
      "factory moving transport Klang Valley",
      "lorry crane rental Shah Alam",
    ],
  },
  storageWarehousing: {
    path: "/storage-warehousing/",
    title: `Industrial Storage & Warehousing Solutions Selangor | ${COMPANY_INFO.displayName}`,
    description:
      "Short-term and long-term machinery storage, equipment holding and industrial warehousing in Shah Alam, Selangor with 2T–23T forklift loading.",
    keywords: [
      "industrial machinery storage Selangor",
      "warehousing services Selangor",
      "equipment storage Shah Alam",
    ],
  },
  contact: {
    path: "/contact-us/",
    title: `Contact Us | Direct WhatsApp & Telephone Enquiries | ${COMPANY_INFO.displayName}`,
    description:
      "WhatsApp, call or email our Shah Alam team directly for 2T–23T forklift rental, machinery shifting, transport or storage across Selangor.",
    keywords: [
      "forklift rental contact Selangor",
      "low-bed trailer contact Klang Valley",
      "machinery shifting enquiry Shah Alam",
    ],
  },
  privacy: {
    path: "/privacy-policy/",
    title: `Privacy Policy | ${COMPANY_INFO.displayName}`,
    description: `Privacy notice and personal data handling guidelines for ${COMPANY_INFO.legalName}.`,
    keywords: ["privacy policy"],
  },
};

export function buildPageMetadata(key: PageKey): Metadata {
  const cfg = PAGE_SEO[key];
  const canonicalUrl = cfg.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${cfg.path}`;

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
    foundingDate: "1948",
    description:
      "Malaysian industrial equipment rental and transport company established since 1948, providing forklifts from 2T to 23T (2T–5T, 6T, 8T, 10T, 15T, 18T, 23T), machinery shifting, low-bed trailers, lorry cranes and warehousing across Selangor and the Klang Valley.",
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
      "Forklift Rental (2T–23T)",
      "Machinery Shifting and Factory Moving",
      "Daily and Monthly Forklift Rental",
      "Trailer and Low-Bed Trailer Transportation",
      "Truck With Crane (TWC) Haulage",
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
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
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
