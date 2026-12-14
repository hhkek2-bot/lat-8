import type { Metadata } from "next";
import { COMPANY_INFO, CONTACTS, SERVICE_AREAS, SITE_URL } from "./company";
import type { FAQItem } from "./services";

export type PageKey =
  | "home"
  | "about"
  | "forkliftRental"
  | "transportation"
  | "storageWarehousing"
  | "contact";

export type HreflangBase = "" | "forklift-rental" | "transportation";

interface PageSEOConfig {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  absoluteTitle?: boolean;
  hreflangBase?: HreflangBase;
}

const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-cover.jpg`;

export const PAGE_SEO: Record<PageKey, PageSEOConfig> = {
  home: {
    path: "/",
    title: `Forklift Rental (2T–23T) & Machinery Moving Selangor | ${COMPANY_INFO.displayName}`,
    description:
      "2T–23T forklift rental (6T, 8T, 10T, 15T, 18T, 23T), machinery shifting, low-bed trailers, lorry cranes & warehousing across Selangor and Klang Valley.",
    keywords: [
      "forklift rental Selangor",
      "heavy-duty forklift rental Klang Valley",
      "machinery shifting Selangor",
      "18 ton forklift rental",
      "23 ton forklift rental",
      "low-bed trailer Selangor",
      "industrial warehousing Selangor",
    ],
    absoluteTitle: true,
    hreflangBase: "",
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
      "Rent 2T–23T forklifts (2T–5T, 6T, 8T, 10T, 15T, 18T, 23T) for daily, weekly or monthly machinery shifting in Shah Alam, Klang, Subang & Selangor.",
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
      "weekly forklift rental",
      "monthly forklift rental",
    ],
    hreflangBase: "forklift-rental",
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
    hreflangBase: "transportation",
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
};

function buildHreflangLanguages(hreflangBase?: HreflangBase) {
  if (hreflangBase === undefined) return undefined;
  const suffix = hreflangBase ? `${hreflangBase}/` : "";
  return {
    "en-MY": `${SITE_URL}/${suffix}`,
    "ms-MY": `${SITE_URL}/ms/${suffix}`,
    "zh-Hans-MY": `${SITE_URL}/zh/${suffix}`,
    "x-default": `${SITE_URL}/${suffix}`,
  };
}

export function buildLocalizedPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  locale: "ms_MY" | "zh_MY";
  hreflangBase: HreflangBase;
  absoluteTitle?: boolean;
}): Metadata {
  const canonicalUrl = `${SITE_URL}${input.path}`;
  const languages = buildHreflangLanguages(input.hreflangBase);

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: {
      canonical: canonicalUrl,
      ...(languages ? { languages } : {}),
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: input.title,
      description: input.description,
      url: canonicalUrl,
      siteName: COMPANY_INFO.displayName,
      locale: input.locale,
      type: "website",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1600,
          height: 1000,
          alt: `${COMPANY_INFO.displayName} — 2T–23T Forklift Rental & Machinery Moving Selangor`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function buildPageMetadata(key: PageKey): Metadata {
  const cfg = PAGE_SEO[key];
  const canonicalUrl = cfg.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${cfg.path}`;
  const languages = buildHreflangLanguages(cfg.hreflangBase);

  return {
    title: cfg.absoluteTitle ? { absolute: cfg.title } : cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    alternates: {
      canonical: canonicalUrl,
      ...(languages ? { languages } : {}),
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: cfg.title,
      description: cfg.description,
      url: canonicalUrl,
      siteName: COMPANY_INFO.displayName,
      locale: "en_MY",
      type: "website",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1600,
          height: 1000,
          alt: `${COMPANY_INFO.displayName} — 2T–23T Forklift Rental & Machinery Moving Selangor`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cfg.title,
      description: cfg.description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_INFO.displayName,
    legalName: COMPANY_INFO.legalName,
    foundingDate: "1948",
    logo: `${SITE_URL}${COMPANY_INFO.logoPath}`,
    image: DEFAULT_OG_IMAGE,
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
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Forklift Rental & Machinery Shifting",
        name: CONTACTS.forklift.contactPerson,
        telephone: CONTACTS.forklift.phoneDisplay,
        email: CONTACTS.forklift.email,
        availableLanguage: ["English", "Malay", "Chinese"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Office & General Enquiries",
        telephone: CONTACTS.general.phoneDisplay,
        email: COMPANY_INFO.secondaryEmail,
        availableLanguage: ["English", "Malay", "Chinese"],
      },
    ],
    knowsAbout: [
      "Forklift Rental (2T–23T)",
      "Machinery Shifting and Factory Moving",
      "Daily, Weekly and Monthly Forklift Rental",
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
