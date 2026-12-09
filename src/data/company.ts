export type ContactDepartmentKey = "forklift" | "transportation" | "storage" | "general";

export interface ContactPerson {
  id: ContactDepartmentKey;
  department: string;
  shortDepartment: string;
  contactPerson: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  secondaryPhoneDisplay?: string;
  secondaryPhoneHref?: string;
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
  description: string;
}

export interface CompanyStat {
  value: string;
  label: string;
  detail: string;
}

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://lat-8.com"
).replace(/\/+$/, "");

export const COMPANY_INFO = {
  legalName: "Lian Ann Lorry Transport & Forwarding Sdn Bhd",
  associatedLegalName: "Lian Ann Transport Sdn Bhd",
  displayName: "Lian Ann Transport",
  shortName: "LAT",
  logoPath: "/images/lian-ann-logo.svg",
  webstoreUrl: "https://store.lat-8.com/",
  webstore: {
    url: "https://store.lat-8.com/",
    tenantId: "69ed8a536b52d84588c5c4aa",
    aiAgentId: "69ed8a536b52d84588c5c4c1",
    aiAgentName: "Lian Ann Equipment Rental Assistant",
    aiAgentUrl: "https://store.lat-8.com/ai?agent=69ed8a536b52d84588c5c4c1",
    aiAgentEmbedUrl:
      "https://store.lat-8.com/ai/embed?agent=69ed8a536b52d84588c5c4c1&embed=1",
  },
  websiteDisplay: "www.malaysiaforkliftrental.com",
  registrationNo: "28139-T",
  tagline: "Lift. Move. Store.",
  establishedClaim:
    "Long-established Malaysian operation with roots reportedly dating back to the Japanese occupation period (exact founding year subject to verification).",
  establishedShort: "Decades of Industry Experience",
  coverageStatement: "Serving Selangor, Klang Valley and surrounding industrial regions.",
  address: {
    street: "Lot 6411 & 6667, Jln. Dato Mohd Sidin, Kg. Bukit Badak, Seksyen 36",
    town: "Shah Alam",
    postcode: "40470",
    state: "Selangor Darul Ehsan",
    country: "Malaysia",
    full: "Lot 6411 & 6667, Jln. Dato Mohd Sidin, Kg. Bukit Badak, Seksyen 36, 40470 Shah Alam, Selangor Darul Ehsan, Malaysia",
    googleMapsHref:
      "https://www.google.com/maps/search/?api=1&query=Lot+6411+%26+6667+Jalan+Dato+Mohd+Sidin+Kampung+Bukit+Badak+Seksyen+36+40470+Shah+Alam+Selangor",
  },
  operatingHours: {
    weekdays: "[Monday – Friday Hours — To Be Confirmed]",
    saturday: "[Saturday Hours — To Be Confirmed]",
    sunday: "[Sunday / Public Holiday Policy — To Be Confirmed]",
    summary: "[Operating Hours — To Be Confirmed]",
  },
  primaryContactName: "Elias Ping",
  generalPhoneDisplay: "+60 17-374 6886",
  generalPhoneHref: "tel:+60173746886",
  officePhones: [
    { display: "03-3372 4635", href: "tel:+60333724635" },
    { display: "03-3372 4636", href: "tel:+60333724636" },
    { display: "03-3371 7666", href: "tel:+60333717666" },
  ],
  officePhoneSummary: "03-3372 4635 / 36 · 03-3371 7666",
  faxDisplay: "03-3372 4634",
  generalWhatsAppNumber: "60173746886",
  generalEmail: "eliasping72@lianann.com",
  secondaryEmail: "hi@malaysiaforkliftrental.com",
} as const;

export const CONTACTS: Record<ContactDepartmentKey, ContactPerson> = {
  forklift: {
    id: "forklift",
    department: "Forklift Rental Enquiries",
    shortDepartment: "Forklift Rental",
    contactPerson: "Elias Ping",
    role: "Heavy Forklift Fleet (6T–15T+)",
    phoneDisplay: "+60 17-374 6886",
    phoneHref: "tel:+60173746886",
    secondaryPhoneDisplay: "03-3371 7666",
    secondaryPhoneHref: "tel:+60333717666",
    whatsappNumber: "60173746886",
    whatsappMessage:
      "Hi Elias, I would like to enquire about heavy-duty forklift rental. Could you assist me?",
    email: "eliasping72@lianann.com",
    description:
      "Daily and monthly availability for 6T, 8T, 10T and 15T heavy-duty forklifts.",
  },
  transportation: {
    id: "transportation",
    department: "Transportation Enquiries",
    shortDepartment: "Transportation",
    contactPerson: "Elias Ping",
    role: "Low Loaders, Truck With Crane (TWC) & Hydraulic Tail-Lifts",
    phoneDisplay: "+60 17-374 6886",
    phoneHref: "tel:+60173746886",
    secondaryPhoneDisplay: "03-3372 4635",
    secondaryPhoneHref: "tel:+60333724635",
    whatsappNumber: "60173746886",
    whatsappMessage:
      "Hi Elias, I would like to enquire about trailer, low loader or truck with crane transportation services.",
    email: "eliasping72@lianann.com",
    description:
      "Low loaders, trailer haulage, truck with crane (TWC) and hydraulic tail-lift transport.",
  },
  storage: {
    id: "storage",
    department: "Storage & Warehousing Enquiries",
    shortDepartment: "Storage & Warehousing",
    contactPerson: "Elias Ping",
    role: "Shah Alam Yard & Warehousing",
    phoneDisplay: "+60 17-374 6886",
    phoneHref: "tel:+60173746886",
    secondaryPhoneDisplay: "03-3372 4636",
    secondaryPhoneHref: "tel:+60333724636",
    whatsappNumber: "60173746886",
    whatsappMessage:
      "Hi Elias, I would like to enquire about your industrial storage and warehousing services.",
    email: "eliasping72@lianann.com",
    description:
      "Short-term and long-term machinery storage, industrial goods warehousing and loading support.",
  },
  general: {
    id: "general",
    department: "General Enquiries",
    shortDepartment: "General Office",
    contactPerson: "Shah Alam Office Desk",
    role: "Lian Ann Lorry Transport & Forwarding Sdn Bhd (28139-T)",
    phoneDisplay: "03-3372 4635",
    phoneHref: "tel:+60333724635",
    secondaryPhoneDisplay: "03-3371 7666",
    secondaryPhoneHref: "tel:+60333717666",
    whatsappNumber: "60173746886",
    whatsappMessage:
      "Hi, I would like to speak with Lian Ann Transport regarding forklift rental, transportation or warehousing services.",
    email: "hi@malaysiaforkliftrental.com",
    description:
      "Main office lines, corporate accounts, billing and general company enquiries.",
  },
};

export const CONTACT_LIST: ContactPerson[] = [
  CONTACTS.forklift,
  CONTACTS.transportation,
  CONTACTS.storage,
  CONTACTS.general,
];

export function buildWhatsAppHref(contact: ContactPerson, customMessage?: string): string {
  const message = customMessage ?? contact.whatsappMessage;
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const COMPANY_STATS: CompanyStat[] = [
  {
    value: "100+",
    label: "Fleet Units",
    detail: "Operational fleet supporting industrial material handling",
  },
  {
    value: "6T–15T",
    label: "Forklifts",
    detail: "Specialised in heavy-duty forklifts above 5 tonnes",
  },
  {
    value: "Daily & Monthly",
    label: "Rental",
    detail: "Flexible short-term and ongoing factory contracts",
  },
  {
    value: "Decades",
    label: "of Experience",
    detail: "Long-established Shah Alam & Klang Valley operator",
  },
];

export const SERVICE_AREAS = {
  primaryHeadline: "Selangor & Klang Valley",
  coverageStatement: "Serving Selangor, Klang Valley and surrounding industrial regions.",
  primaryAreas: [
    "Shah Alam",
    "Klang",
    "Port Klang",
    "Bukit Raja",
    "Pulau Indah",
    "Subang",
    "Puchong",
    "Rawang",
    "Meru",
    "Kapar",
    "Banting",
    "Kuala Lumpur",
  ],
  extendedNote:
    "Extended coverage to Nilai, Seremban and nearby Negeri Sembilan industrial zones is available upon project confirmation.",
  extendedAreas: ["Nilai", "Seremban", "Negeri Sembilan"],
} as const;

export const MAIN_NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Forklift Rental", href: "/forklift-rental" },
  { label: "Transportation", href: "/transportation" },
  { label: "Storage & Warehousing", href: "/storage-warehousing" },
  { label: "Contact Us", href: "/contact-us" },
] as const;
