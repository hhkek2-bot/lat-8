import type { MediaAssetKey } from "./media";

export interface ForkliftCategory {
  id: string;
  slug: string;
  tonnageLabel: string;
  title: string;
  homeSummary: string;
  shortSummary: string;
  mediaKey: MediaAssetKey;
  whatsappPreset: string;
  specs: {
    brand: string;
    model: string;
    ratedCapacity: string;
    loadCentre: string;
    maxLiftHeight: string;
    mastType: string;
    fuelType: string;
    forkDimensions: string;
    equipmentDimensions: string;
    rentalArrangements: string;
  };
  suitableApplications: string[];
  notes: string;
}

export const FORKLIFT_SELECTION_NOTE =
  "Final equipment selection is subject to load dimensions, load centre, lifting height and site conditions.";

export const FORKLIFT_CATEGORIES: ForkliftCategory[] = [
  {
    id: "6-ton",
    slug: "6-ton",
    tonnageLabel: "6T",
    title: "6 Ton Forklift",
    homeSummary: "For factory lines, pallets and mid-weight machinery.",
    shortSummary:
      "Practical entry point into heavy-duty industrial lifting for factory lines, mid-weight machinery and palletised bulk loads.",
    mediaKey: "fleet6t",
    whatsappPreset:
      "Hi, I would like to enquire about renting a 6-tonne heavy-duty forklift. Could you assist me?",
    specs: {
      brand: "TCM / Fleet Verified Units [Confirm 6T Make(s)]",
      model: "[Verify 6T Model Code(s)]",
      ratedCapacity: "6,000 kg (nominal)",
      loadCentre: "[Verify Spec — e.g. 600 mm]",
      maxLiftHeight: "[Verify Mast Lift Height]",
      mastType: "[Verify Mast Configuration]",
      fuelType: "Diesel",
      forkDimensions: "[Verify Fork Length & Section]",
      equipmentDimensions: "[Verify Overall L × W × H]",
      rentalArrangements: "Daily & Monthly Rental",
    },
    suitableApplications: [
      "Factory production machinery and press handling",
      "Heavy palletised materials, steel bundles and timber packs",
      "Container yard and loading bay cargo transfer",
      "Short-term shutdown maintenance and plant installation",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
  {
    id: "8-ton",
    slug: "8-ton",
    tonnageLabel: "8T",
    title: "8 Ton Forklift",
    homeSummary: "For steel, moulds and heavier factory loads.",
    shortSummary:
      "Built for heavier industrial loads where standard 5-tonne units fall short on rated capacity or load-centre margin.",
    mediaKey: "fleet8t",
    whatsappPreset:
      "Hi, I would like to enquire about renting an 8-tonne heavy-duty forklift. Could you assist me?",
    specs: {
      brand: "TCM (incl. 7T–8T heavy yard units)",
      model: "[Verify 8T Model Code(s)]",
      ratedCapacity: "8,000 kg (nominal)",
      loadCentre: "[Verify Spec — e.g. 600 mm]",
      maxLiftHeight: "[Verify Mast Lift Height]",
      mastType: "[Verify Mast Configuration]",
      fuelType: "Diesel",
      forkDimensions: "[Verify Fork Length & Section]",
      equipmentDimensions: "[Verify Overall L × W × H]",
      rentalArrangements: "Daily & Monthly Rental",
    },
    suitableApplications: [
      "Steel fabrication, metal coils and structural beams",
      "Industrial moulds, dies and heavy manufacturing components",
      "Heavy crated cargo unloading from flatbed trailers",
      "Ongoing yard and warehouse material handling contracts",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
  {
    id: "10-ton",
    slug: "10-ton",
    tonnageLabel: "10T",
    title: "10 Ton Forklift",
    homeSummary: "For steel yards, plant moves and port cargo.",
    shortSummary:
      "High-capacity diesel forklift suited to steel yards, engineering contractors, ports and large plant relocations.",
    mediaKey: "fleet10t",
    whatsappPreset:
      "Hi, I would like to enquire about renting a 10-tonne heavy-duty forklift. Could you assist me?",
    specs: {
      brand: "TCM",
      model: "FD100Z / FD100Z8",
      ratedCapacity: "10,000 kg (nominal)",
      loadCentre: "[Verify Spec — e.g. 600 mm]",
      maxLiftHeight: "[Verify Mast Lift Height]",
      mastType: "[Verify Mast Configuration]",
      fuelType: "Diesel",
      forkDimensions: "[Verify Fork Length & Section]",
      equipmentDimensions: "[Verify Overall L × W × H]",
      rentalArrangements: "Daily & Monthly Rental",
    },
    suitableApplications: [
      "Heavy steel plates, billets, pipes and precast concrete elements",
      "CNC machinery, transformers and industrial plant equipment",
      "Port Klang and freight forwarding heavy cargo handling",
      "Multi-day or monthly heavy industrial site operations",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
  {
    id: "15-ton",
    slug: "15-ton",
    tonnageLabel: "15T",
    title: "15 Ton Forklift",
    homeSummary: "For oversized machinery and heavy industrial plant.",
    shortSummary:
      "High-tonnage heavy diesel forklift in our rental range for oversized industrial plant, heavy steel and port-linked cargo (with 16T–23T units also available upon enquiry).",
    mediaKey: "fleet15t",
    whatsappPreset:
      "Hi, I would like to enquire about renting a 15-tonne heavy-duty forklift. Could you assist me?",
    specs: {
      brand: "TCM (plus Hyster & Komatsu 16T–23T class units)",
      model: "FD150S-3 (also Hyster H16.00XL, Komatsu FD160E-6, TCM FD230-2)",
      ratedCapacity: "15,000 kg (nominal)",
      loadCentre: "[Verify Spec — e.g. 600 mm / 900 mm]",
      maxLiftHeight: "[Verify Mast Lift Height]",
      mastType: "[Verify Mast Configuration]",
      fuelType: "Diesel",
      forkDimensions: "[Verify Fork Length & Section]",
      equipmentDimensions: "[Verify Overall L × W × H]",
      rentalArrangements: "Daily & Monthly Rental",
    },
    suitableApplications: [
      "Oversized production machinery and heavy industrial vessels",
      "High-tonnage steel coils, heavy structural assemblies and blocks",
      "Low-bed trailer loading and unloading of major plant equipment",
      "Large-scale engineering, shipyard and port-adjacent operations",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
];
