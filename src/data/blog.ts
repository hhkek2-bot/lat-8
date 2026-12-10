import type { MediaAssetKey } from "./media";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedDate: string;
  readTime: string;
  category: string;
  mediaKey: MediaAssetKey;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "lian-ann-transport-story-since-1948",
    title: "Since 1948: From Sungai Rasa, Klang to Heavy Lifting Across Selangor",
    description:
      "How Lian Ann Lorry Transport & Forwarding Sdn Bhd grew from post-war transport roots in Klang into a 100+ unit heavy forklift, low-loader and lorry crane specialist in Shah Alam.",
    publishedDate: "2026-12-10",
    readTime: "4 min read",
    category: "Company Heritage",
    mediaKey: "yardOfficeForklift",
    relatedServiceHref: "/about-us/",
    relatedServiceLabel: "About Lian Ann Transport",
    sections: [
      {
        heading: "Roots in Klang Since 1948",
        paragraphs: [
          "Lian Ann Lorry Transport & Forwarding Sdn Bhd (28139-T) began operations in 1948, building a long-standing reputation in Sungai Rasa along Jalan Batu Tiga, Klang. Over nearly eight decades, the business stayed focused on practical, heavy-duty industrial work rather than general consumer moving.",
        ],
      },
      {
        heading: "Solving Jobs Standard Equipment Could Not Handle",
        paragraphs: [
          "Working directly with factories, machinery dealers and contractors across Selangor, the fleet evolved around specialised capabilities documented in Lian Ann's operational history:",
        ],
        bullets: [
          "Special forklifts above 5 tonnes (6T, 8T, 10T, 12T, 15T and up to 20T–25T capacity on request)",
          "Low-clearance 5T–7T container-entry forklifts and long-fork (72-inch) handling for deep machinery crates",
          "Truck-With-Crane (TWC) self-loading lorries capable of reaching tight factory floors, low-ceiling workshops and highland routes such as Genting Highlands, Fraser's Hill and Cameron Highlands",
          "Low loaders, hydraulic tail-lifts, hydraulic pallet trucks, roller skates and jacks",
        ],
      },
      {
        heading: "Shah Alam Seksyen 36 Today",
        paragraphs: [
          "From our expanded yard at Lot 6411 & 6667, Kg. Bukit Badak, Seksyen 36 in Shah Alam, Lian Ann Transport runs more than 100 operational units—giving industrial buyers one team for lifting, haulage and short- or long-term storage.",
        ],
      },
    ],
  },
  {
    slug: "choosing-heavy-duty-forklift-6t-to-15t-selangor",
    title: "How to Choose Between a 6T, 8T, 10T and 15T Forklift",
    description:
      "Practical factors Selangor factory and logistics managers should check before hiring a heavy-duty forklift above 5 tonnes: load centre, dimensions, lifting height and site surface.",
    publishedDate: "2026-12-10",
    readTime: "4 min read",
    category: "Forklift Rental Guide",
    mediaKey: "serviceForklift",
    relatedServiceHref: "/forklift-rental/",
    relatedServiceLabel: "View 6T–15T Forklift Specifications",
    sections: [
      {
        heading: "Why Nominal Tonnage Alone Is Not Enough",
        paragraphs: [
          "A forklift rated at 10 tonnes only lifts 10,000 kg when the load's centre of gravity sits within the machine's specified load centre. Once a machine crate, steel coil or industrial mould extends further down the forks, effective lifting capacity drops.",
          "Before booking a 6T, 8T, 10T or 15T forklift in Shah Alam, Klang or Port Klang, always confirm the actual weight alongside the physical dimensions of the load.",
        ],
      },
      {
        heading: "Five Measurements to Share Before Booking",
        paragraphs: [
          "Sharing these five details upfront helps our operations team match the right unit from our heavy fleet:",
        ],
        bullets: [
          "Total load weight in kilograms or tonnes",
          "Load length, width and height (including pallet or steel skid)",
          "Required lifting height and any overhead door or roof clearance limits",
          "Ground surface condition (reinforced concrete slab, asphalt or compacted gravel)",
          "Rental duration: daily job or monthly factory contract",
        ],
      },
      {
        heading: "Daily vs Monthly Heavy Forklift Rental",
        paragraphs: [
          "Daily rental suits container unstuffing, factory machine shifting, press installation and scheduled shutdown work. Monthly rental suits manufacturing yards, steel stockists and freight depots with continuous heavy-handling volume.",
        ],
      },
    ],
  },
  {
    slug: "low-loader-vs-lorry-crane-machinery-transport-klang-valley",
    title: "Low Loader vs Lorry Crane (TWC) for Machinery Transport in Selangor",
    description:
      "When to book a low-bed trailer versus a self-loading truck with crane (TWC) for machinery, steel structures and industrial equipment across the Klang Valley.",
    publishedDate: "2026-12-10",
    readTime: "4 min read",
    category: "Heavy Transportation",
    mediaKey: "serviceTransport",
    relatedServiceHref: "/transportation/",
    relatedServiceLabel: "Explore Transportation Services",
    sections: [
      {
        heading: "When a Low Loader Trailer Is the Right Fit",
        paragraphs: [
          "Low loaders (low-bed trailers) feature a dropped deck close to the road surface and rear hydraulic loading ramps. They are built for tall, wheeled or tracked machinery—including heavy forklifts, excavators and oversized production plant—where height clearance and axle weight distribution matter.",
        ],
      },
      {
        heading: "When a Truck With Crane (TWC) Saves Time",
        paragraphs: [
          "A lorry crane combines transport and lifting on one vehicle. For factory deliveries, steel beams, switchgears or crated parts where no forklift or crane is waiting on site, a TWC handles both loading and placement directly.",
        ],
      },
      {
        heading: "Coordinating Transport With Heavy Forklifts",
        paragraphs: [
          "For tight factory floors or high-tonnage machinery moves across Shah Alam, Klang, Subang and Puchong, pairing a low loader or flatbed trailer with a 6T–15T forklift at destination keeps unloading predictable under a single schedule.",
        ],
      },
    ],
  },
  {
    slug: "preparing-factory-site-heavy-forklift-delivery",
    title: "Site Checklist Before Heavy Forklift Delivery or Machinery Storage",
    description:
      "Simple access, surface and staging checks for Selangor industrial plants arranging heavy forklift mobilisation or short-term warehouse storage.",
    publishedDate: "2026-12-10",
    readTime: "3 min read",
    category: "Operations & Storage",
    mediaKey: "aboutHeritage",
    relatedServiceHref: "/storage-warehousing/",
    relatedServiceLabel: "View Storage & Warehousing",
    sections: [
      {
        heading: "Check Gate Width, Turning Space and Surface Load",
        paragraphs: [
          "Heavy forklifts above 5 tonnes—particularly 10T and 15T diesel units with dual front tyres—carry substantial unladen weight and require wider turning clearances than standard 2.5T warehouse forklifts.",
          "Confirm gate width, ramp slopes, overhead pipework and floor bearing strength before low-bed delivery arrives.",
        ],
      },
      {
        heading: "Using Short-Term Yard Storage Between Shipments",
        paragraphs: [
          "When imported machinery clears Port Klang before factory foundations or utility hookups are finished, temporary storage at our Seksyen 36 Shah Alam yard allows safe unloading and holding until your floor is ready for installation.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
