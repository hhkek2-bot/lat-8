import { COMPANY_INFO, CONTACTS, SERVICE_AREAS, SITE_URL } from "@/data/company";
import { FORKLIFT_CATEGORIES, FORKLIFT_SELECTION_NOTE } from "@/data/equipment";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${COMPANY_INFO.displayName}`,
    ``,
    `> ${COMPANY_INFO.tagline} — Forklift rental from 2T to 23T (2T–5T, 6T, 8T, 10T, 15T, 18T, 23T), machinery shifting, trailer and low-bed trailer transportation, lorry cranes and industrial storage and warehousing across Selangor and the Klang Valley.`,
    ``,
    `## Company Overview`,
    `- Legal Name: ${COMPANY_INFO.legalName}`,
    `- Registration: ${COMPANY_INFO.registrationNo}`,
    `- Fleet Size: More than 100 operational units`,
    `- Core Proposition: Lift. Move. Store.`,
    `- Geographical Coverage: ${SERVICE_AREAS.coverageStatement}`,
    `- Primary Areas: ${SERVICE_AREAS.primaryAreas.join(", ")}`,
    `- Extended Coverage (Subject to Confirmation): ${SERVICE_AREAS.extendedAreas.join(", ")}`,
    ``,
    `## Core Pages`,
    `- Home: ${SITE_URL}/`,
    `- About Us: ${SITE_URL}/about-us/`,
    `- Forklift Rental: ${SITE_URL}/forklift-rental/`,
    `- Transportation: ${SITE_URL}/transportation/`,
    `- Storage & Warehousing: ${SITE_URL}/storage-warehousing/`,
    `- Blog & Operations Guides: ${SITE_URL}/blog/`,
    `- Contact Us: ${SITE_URL}/contact-us/`,
    `- Bahasa Malaysia Home: ${SITE_URL}/ms/`,
    `- Sewa Forklift (BM): ${SITE_URL}/ms/forklift-rental/`,
    `- Pengangkutan Berat (BM): ${SITE_URL}/ms/transportation/`,
    `- 中文首页 (Chinese Home): ${SITE_URL}/zh/`,
    `- 重型叉车出租 (Chinese Forklift Rental): ${SITE_URL}/zh/forklift-rental/`,
    `- 重型运输 (Chinese Transportation): ${SITE_URL}/zh/transportation/`,
    `- Online Equipment Webstore: ${COMPANY_INFO.webstore.url}`,
    `- AI Equipment Rental Assistant: ${COMPANY_INFO.webstore.aiAgentUrl}`,
    ``,
    `## Forklift Rental Capacities`,
    ...FORKLIFT_CATEGORIES.map(
      (u) => `- ${u.title} (${u.specs.ratedCapacity}): ${u.shortSummary} Rental: ${u.specs.rentalArrangements}.`
    ),
    `- Sizing Note: ${FORKLIFT_SELECTION_NOTE}`,
    ``,
    `## Direct Contacts`,
    `- Forklift Rental: ${CONTACTS.forklift.contactPerson} | ${CONTACTS.forklift.phoneDisplay} | ${CONTACTS.forklift.email}`,
    `- Transportation: ${CONTACTS.transportation.contactPerson} | ${CONTACTS.transportation.phoneDisplay} | ${CONTACTS.transportation.email}`,
    `- Storage & Warehousing: ${CONTACTS.storage.contactPerson} | ${CONTACTS.storage.phoneDisplay} | ${CONTACTS.storage.email}`,
    `- General Enquiries: ${CONTACTS.general.contactPerson} | ${CONTACTS.general.phoneDisplay} | ${COMPANY_INFO.generalEmail}`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
