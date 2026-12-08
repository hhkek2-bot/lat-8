import type { ContactDepartmentKey } from "./company";
import type { MediaAssetKey } from "./media";

export interface CoreService {
  id: string;
  pillar: "LIFT" | "MOVE" | "STORE";
  title: string;
  href: string;
  mediaKey: MediaAssetKey;
  contactKey: ContactDepartmentKey;
  shortDescription: string;
  ctaLabel: string;
  highlights: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const CORE_SERVICES: CoreService[] = [
  {
    id: "forklift-rental",
    pillar: "LIFT",
    title: "Heavy-Duty Forklift Rental",
    href: "/forklift-rental",
    mediaKey: "serviceForklift",
    contactKey: "forklift",
    shortDescription:
      "6T, 8T, 10T and 15T forklifts for industrial material handling requirements, available for daily and monthly rental.",
    ctaLabel: "Enquire About Forklift Rental",
    highlights: [
      "Specialised in heavy-duty capacities above 5 tonnes",
      "Daily and monthly rental options",
      "Fleet of more than 100 operational units",
    ],
  },
  {
    id: "transportation",
    pillar: "MOVE",
    title: "Transportation Services",
    href: "/transportation",
    mediaKey: "serviceTransport",
    contactKey: "transportation",
    shortDescription:
      "Trailer and low-bed trailer transportation for machinery, equipment and industrial cargo across Selangor and the Klang Valley.",
    ctaLabel: "Contact Our Transportation Team",
    highlights: [
      "Trailer and low-bed trailer haulage",
      "Heavy machinery and industrial equipment moves",
      "Coordinated delivery alongside rental forklifts",
    ],
  },
  {
    id: "storage-warehousing",
    pillar: "STORE",
    title: "Storage & Warehousing",
    href: "/storage-warehousing",
    mediaKey: "serviceStorage",
    contactKey: "storage",
    shortDescription:
      "Storage and warehousing solutions for industrial equipment, machinery and goods with loading and transportation support.",
    ctaLabel: "Enquire About Storage & Warehousing",
    highlights: [
      "Machinery, equipment and industrial goods storage",
      "Short-term and long-term storage arrangements",
      "Heavy-duty forklift loading and unloading support",
    ],
  },
];

export const TRANSPORTATION_CATEGORIES = [
  {
    title: "Truck With Crane (TWC) & Trailer Transport",
    description:
      "Self-loading lorry cranes and road haulage trailers for industrial goods, steel structures, containers, crated equipment and factory cargo across Klang Valley industrial estates.",
    specsNote: "Trailer deck length, crane lifting reach and payload limits: [Verify Fleet Vehicle Specifications]",
  },
  {
    title: "Low Loader & Low-Bed Trailer Transportation",
    description:
      "Low-deck haulage designed for tall, heavy or wheeled machinery that requires lower ground-to-deck clearance and rear hydraulic ramp loading.",
    specsNote: "Low-bed capacity and axle configuration: [Verify Fleet Vehicle Specifications]",
  },
  {
    title: "Heavy Machinery & Hydraulic Tail-Lift Haulage",
    description:
      "Point-to-point transport for manufacturing machinery, plant equipment and palletised loads—including hydraulic tail-lift trucks and hydraulic pallet truck support for ground-level loading.",
    specsNote: "Route assessment and loading requirements confirmed prior to dispatch.",
  },
  {
    title: "Industrial Equipment Transportation",
    description:
      "Coordinated transport for rental forklifts, site equipment and contractor assets—allowing you to book both the forklift and its delivery together.",
    specsNote: "Synchronised delivery and collection with your forklift rental schedule.",
  },
] as const;

export const STORAGE_CAPABILITIES = [
  {
    title: "Machinery Storage",
    description:
      "Practical holding space for production machinery awaiting factory commissioning, plant relocation, resale or maintenance scheduling.",
  },
  {
    title: "Equipment Storage",
    description:
      "Dedicated space for contractors, engineering teams and machinery dealers holding industrial equipment between projects.",
  },
  {
    title: "Industrial Goods Storage",
    description:
      "Short-term and longer-term warehousing for bulky or heavy industrial stock that requires forklift handling rather than manual racking.",
  },
  {
    title: "Short-Term & Long-Term Arrangements",
    description:
      "Flexible storage durations matched to project timelines, container clearance schedules or seasonal factory overflow.",
  },
  {
    title: "Loading & Unloading Support",
    description:
      "Direct access to heavy-duty forklifts (6T–15T) for safe, efficient handling when cargo arrives or departs.",
  },
  {
    title: "Transportation Coordination",
    description:
      "In-house trailer and low-bed transport coordination so goods move cleanly between port, warehouse and factory floor.",
  },
] as const;

export const FORKLIFT_FAQS: FAQItem[] = [
  {
    question: "What forklift capacities are available for rental?",
    answer:
      "We specialise in heavy-duty forklifts above 5 tonnes, covering 6-tonne, 8-tonne, 10-tonne and 15-tonne capacities within a fleet of more than 100 units.",
  },
  {
    question: "Can I rent a forklift on a daily basis?",
    answer:
      "Yes. Daily forklift rental is available for short-term factory tasks, machinery unloading, container jobs and scheduled maintenance work, subject to unit availability and transport scheduling.",
  },
  {
    question: "Is monthly forklift rental available?",
    answer:
      "Yes. Monthly forklift rental is available for ongoing factory, warehouse, port-adjacent and industrial yard operations.",
  },
  {
    question: "What information is needed to recommend a suitable forklift?",
    answer:
      "Please share the load weight, load dimensions, required lifting height, load centre if known, site surface and access conditions, and whether the work is indoors or outdoors. Final equipment selection depends on load dimensions, load centre, lifting height and site conditions—not nominal tonnage alone.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We serve Selangor, the Klang Valley and surrounding industrial regions, including Shah Alam, Klang, Port Klang, Bukit Raja, Pulau Indah, Subang, Puchong, Rawang, Meru, Kapar, Banting and Kuala Lumpur. Extended coverage to Nilai, Seremban and Negeri Sembilan is subject to confirmation.",
  },
  {
    question: "Can you arrange delivery of the forklift to our site?",
    answer:
      "Yes. We operate trailer and low-bed trailer transportation services and can coordinate delivery and collection of rental units alongside your project schedule.",
  },
];

export const TRANSPORTATION_FAQS: FAQItem[] = [
  {
    question: "Do you provide low-bed trailer transportation?",
    answer:
      "Yes. We provide both standard trailer transportation and low-bed trailer transportation for heavy machinery, industrial equipment and oversized cargo across Selangor and the Klang Valley.",
  },
  {
    question: "Can transportation be arranged together with heavy forklift rental?",
    answer:
      "Yes. Many customers arrange low-bed trailer haulage alongside a 6T–15T forklift at the origin or destination site so loading, transport and unloading are coordinated under one team.",
  },
  {
    question: "What details are needed for a transportation enquiry?",
    answer:
      "Provide the pickup and delivery addresses, equipment or cargo weight and dimensions (L × W × H), preferred date, and whether loading or unloading forklift assistance is needed at either end.",
  },
];

export const STORAGE_FAQS: FAQItem[] = [
  {
    question: "Do you provide machinery and industrial goods storage?",
    answer:
      "Yes. We offer short-term and long-term storage and warehousing solutions for industrial machinery, contractor equipment and heavy commercial goods.",
  },
  {
    question: "Is forklift handling included for incoming and outgoing cargo?",
    answer:
      "Loading and unloading support using our heavy-duty forklift fleet, together with trailer or low-bed transportation coordination, can be arranged as part of your storage scope.",
  },
  {
    question: "What facility specifications are confirmed prior to storage?",
    answer:
      "Exact warehouse location, bay dimensions, covered versus open-yard allocation, access hours and security arrangements are confirmed directly with our storage team based on your cargo requirements.",
  },
];
