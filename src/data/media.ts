export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  sourceType: "genuine" | "illustrative";
  captionNote?: string;
}

export const MEDIA_ASSETS = {
  heroFleet: {
    id: "hero-fleet",
    src: "/images/hero-fleet.webp",
    alt: "Lineup of heavy-duty yellow and charcoal TCM dual-wheel forklifts parked under the covered bay at the Shah Alam yard",
    width: 2400,
    height: 1350,
    sourceType: "genuine",
  },
  serviceForklift: {
    id: "service-forklift",
    src: "/images/service-forklift.webp",
    alt: "Heavy-duty TCM forklift with dual front tyres and extended forks in the covered industrial yard",
    width: 1920,
    height: 1280,
    sourceType: "genuine",
  },
  serviceTransport: {
    id: "service-transport",
    src: "/images/service-transport.webp",
    alt: "Red heavy-duty low-bed trailer with raised rear loading ramps and prime movers in the Selangor yard",
    width: 1920,
    height: 1280,
    sourceType: "genuine",
  },
  serviceStorage: {
    id: "service-storage",
    src: "/images/service-storage.webp",
    alt: "Covered warehouse bay storing crated machinery and wrapped industrial equipment with forklift handling",
    width: 1920,
    height: 1280,
    sourceType: "illustrative",
    captionNote: "Illustrative storage view — replace with dedicated bay photo if preferred.",
  },
  fleet2t5t: {
    id: "fleet-2t-5t",
    src: "/images/fleet-2t-5t.webp",
    alt: "Compact 2-to-5-tonne yellow forklift in the covered Shah Alam yard",
    width: 1600,
    height: 1200,
    sourceType: "genuine",
  },
  fleet6t: {
    id: "fleet-6t",
    src: "/images/fleet-6t.webp",
    alt: "6-tonne class heavy-duty yellow and charcoal diesel forklift in three-quarter front view at the industrial yard",
    width: 1600,
    height: 1200,
    sourceType: "illustrative",
    captionNote: "Illustrative 6T class visual — replace with unit photo if required.",
  },
  fleet8t: {
    id: "fleet-8t",
    src: "/images/fleet-8t.webp",
    alt: "Clean TCM 7-to-8-tonne class heavy-duty yellow diesel forklift in side profile under the covered yard bay",
    width: 1600,
    height: 1200,
    sourceType: "genuine",
  },
  fleet10t: {
    id: "fleet-10t",
    src: "/images/fleet-10t.webp",
    alt: "10-tonne heavy-duty yellow forklift (100 series) in side profile at the industrial yard",
    width: 1600,
    height: 1200,
    sourceType: "genuine",
  },
  fleet15t: {
    id: "fleet-15t",
    src: "/images/fleet-15t.webp",
    alt: "15-tonne class heavy-duty yellow and charcoal forklift with dual front tyres and tall mast",
    width: 1600,
    height: 1200,
    sourceType: "illustrative",
    captionNote: "Illustrative 15T class visual — replace with unit photo if required.",
  },
  fleet18t: {
    id: "fleet-18t",
    src: "/images/fleet-18t.webp",
    alt: "16-to-18-tonne class heavy-duty yellow forklift with enclosed cab and heavy mast",
    width: 1600,
    height: 1200,
    sourceType: "genuine",
  },
  fleet23t: {
    id: "fleet-23t",
    src: "/images/fleet-23t.webp",
    alt: "23-tonne TCM FD230 heavy-duty forklift in the Lian Ann Transport Shah Alam yard",
    width: 1600,
    height: 1200,
    sourceType: "genuine",
  },
  fleet12t: {
    id: "fleet-12t",
    src: "/images/fleet-12t.webp",
    alt: "12-tonne heavy-duty yellow forklift (120 series) in side profile at the Shah Alam yard",
    width: 1600,
    height: 1200,
    sourceType: "genuine",
  },
  yardOfficeForklift: {
    id: "yard-office-forklift",
    src: "/images/yard-office-forklift.webp",
    alt: "Heavy-duty 7-tonne forklift parked outside the two-storey Lian Ann Transport office building in Shah Alam",
    width: 1920,
    height: 1280,
    sourceType: "genuine",
  },
  aboutHeritage: {
    id: "about-heritage",
    src: "/images/about-heritage.webp",
    alt: "Two-storey operations office building with Selangor and Malaysian flags beside the covered heavy forklift bays",
    width: 1600,
    height: 1200,
    sourceType: "genuine",
  },
  transportLowbed: {
    id: "transport-lowbed",
    src: "/images/transport-lowbed.webp",
    alt: "Multiple red low-bed trailers and lorry crane vehicles parked in the Selangor transport yard",
    width: 1920,
    height: 1280,
    sourceType: "genuine",
  },
  transportCranes: {
    id: "transport-cranes",
    src: "/images/transport-cranes.webp",
    alt: "Red Truck With Crane (TWC) dropside lorry equipped with hydraulic crane PMA 66931 at the Selangor yard",
    width: 1920,
    height: 1280,
    sourceType: "genuine",
  },
  workshopBay: {
    id: "workshop-bay",
    src: "/images/workshop-bay.webp",
    alt: "Covered heavy forklift maintenance and fleet parking bay inside the industrial yard",
    width: 1920,
    height: 1280,
    sourceType: "genuine",
  },
  warehouseInterior: {
    id: "warehouse-interior",
    src: "/images/warehouse-interior.webp",
    alt: "Interior concrete bay of industrial storage warehouse with crated machinery, factory equipment and forklift",
    width: 1920,
    height: 1280,
    sourceType: "illustrative",
    captionNote: "Illustrative interior storage bay view matching yard structure — replace with verified facility photo if preferred.",
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaAssetKey = keyof typeof MEDIA_ASSETS;
