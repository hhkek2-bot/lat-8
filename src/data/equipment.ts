import type { MediaAssetKey } from "./media";

export interface ForkliftCategory {
  id: string;
  slug: string;
  tonnageLabel: string;
  tonnageAbove: string;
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
    id: "2-5-ton",
    slug: "2-5-ton",
    tonnageLabel: "2T–5T",
    tonnageAbove: "2T to 5T Class",
    title: "2T–5T Forklift",
    homeSummary: "For indoor warehouse shifting, container unstuffing and compact moving.",
    shortSummary:
      "Compact and standard forklifts from 2 tonnes onward for indoor factory aisles, shophouses, container entry and light-to-medium shifting jobs.",
    mediaKey: "fleet2t5t",
    whatsappPreset:
      "Hi, I would like to enquire about renting a 2T to 5T forklift for shifting or moving. Could you assist me?",
    specs: {
      brand: "TCM / Fleet Verified Units [Confirm 2T–5T Make(s)]",
      model: "[Verify 2T–5T Model Code(s)]",
      ratedCapacity: "2,000 – 5,000 kg (nominal)",
      loadCentre: "[Verify Spec — e.g. 500 mm / 600 mm]",
      maxLiftHeight: "[Verify Mast Lift Height]",
      mastType: "[Verify Mast Configuration / Low-Clearance Container Mast]",
      fuelType: "Diesel / Electric / LPG [Verify Per Unit]",
      forkDimensions: "[Verify Fork Length & Section]",
      equipmentDimensions: "[Verify Overall L × W × H]",
      rentalArrangements: "Daily & Monthly Rental",
    },
    suitableApplications: [
      "Indoor warehouse shifting and palletised stock movement",
      "Container stuffing and unstuffing with low-clearance masts",
      "Light workshop machinery moving and factory floor positioning",
      "Short-term event, exhibition and shophouse unloading",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
  {
    id: "6-ton",
    slug: "6-ton",
    tonnageLabel: "6T",
    tonnageAbove: "6 Tonne Class",
    title: "6 Ton Forklift",
    homeSummary: "For factory shifting, crated equipment and mid-weight machinery moves.",
    shortSummary:
      "Practical heavy-duty forklift for factory machinery shifting, crated industrial goods and palletised bulk moving.",
    mediaKey: "fleet6t",
    whatsappPreset:
      "Hi, I would like to enquire about renting a 6-tonne forklift for shifting or moving. Could you assist me?",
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
      "Factory production line shifting and machinery positioning",
      "Heavy palletised materials, timber packs and crated cargo moving",
      "Loading bay and warehouse cargo transfer",
      "Short-term plant maintenance and equipment installation",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
  {
    id: "8-ton",
    slug: "8-ton",
    tonnageLabel: "8T",
    tonnageAbove: "8 Tonne Class",
    title: "8 Ton Forklift",
    homeSummary: "For machine moving, industrial moulds and heavier factory shifting.",
    shortSummary:
      "Built for heavier machinery shifting and equipment moving where standard 5-tonne units fall short on rated capacity or load-centre margin.",
    mediaKey: "fleet8t",
    whatsappPreset:
      "Hi, I would like to enquire about renting an 8-tonne forklift for shifting or moving. Could you assist me?",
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
      "Factory machinery shifting and production equipment relocation",
      "Industrial moulds, dies and heavy manufacturing components",
      "Heavy crated machinery unloading from flatbed and low-bed trailers",
      "Ongoing factory and warehouse shifting contracts",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
  {
    id: "10-ton",
    slug: "10-ton",
    tonnageLabel: "10T",
    tonnageAbove: "10 Tonne Class",
    title: "10 Ton Forklift",
    homeSummary: "For large plant shifting, CNC machines and factory relocations.",
    shortSummary:
      "High-capacity diesel forklift suited to heavy machinery shifting, factory relocations, long-fork handling and major equipment moves.",
    mediaKey: "fleet10t",
    whatsappPreset:
      "Hi, I would like to enquire about renting a 10-tonne forklift for shifting or moving. Could you assist me?",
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
      "Full factory relocation and heavy machinery shifting",
      "CNC machinery, injection moulding machines and transformers",
      "Containerised heavy cargo unstuffing and yard moving",
      "Multi-day or monthly industrial site moving operations",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
  {
    id: "15-ton",
    slug: "15-ton",
    tonnageLabel: "15T",
    tonnageAbove: "15 Tonne Class",
    title: "15 Ton Forklift",
    homeSummary: "For oversized production machinery and heavy plant shifting.",
    shortSummary:
      "High-tonnage heavy diesel forklift for moving oversized production plant, heavy industrial machinery and large factory equipment.",
    mediaKey: "fleet15t",
    whatsappPreset:
      "Hi, I would like to enquire about renting a 15-tonne forklift for shifting or moving. Could you assist me?",
    specs: {
      brand: "TCM",
      model: "FD150S-3",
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
      "Oversized production machinery and industrial plant shifting",
      "Heavy generator, compressor and chiller positioning",
      "Low-bed trailer loading and unloading during factory moves",
      "Large-scale engineering and industrial equipment installation",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
  {
    id: "18-ton",
    slug: "18-ton",
    tonnageLabel: "18T",
    tonnageAbove: "18 Tonne Class",
    title: "18 Ton Forklift",
    homeSummary: "For high-tonnage machinery shifting and extra-heavy factory moves.",
    shortSummary:
      "Extra-heavy forklift class bridging 15T to 23T requirements for major machinery shifting, heavy factory press moves and high-load-centre equipment.",
    mediaKey: "fleet18t",
    whatsappPreset:
      "Hi, I would like to enquire about renting an 18-tonne forklift for heavy machinery shifting. Could you assist me?",
    specs: {
      brand: "Hyster / Komatsu / TCM (16T–18T class units)",
      model: "Hyster H16.00XL / Komatsu FD160E-6 [Verify 18T Spec]",
      ratedCapacity: "18,000 kg (nominal)",
      loadCentre: "[Verify Spec — e.g. 900 mm / 1,200 mm]",
      maxLiftHeight: "[Verify Mast Lift Height]",
      mastType: "[Verify Mast Configuration]",
      fuelType: "Diesel",
      forkDimensions: "[Verify Fork Length & Section]",
      equipmentDimensions: "[Verify Overall L × W × H]",
      rentalArrangements: "Daily & Monthly Rental",
    },
    suitableApplications: [
      "Extra-heavy factory machinery shifting and press installation",
      "Long-load-centre industrial equipment moving where 15T is at limit",
      "Coordinated low-loader unloading and indoor bay placement",
      "Plant expansion, turnkey factory move and shutdown operations",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
  {
    id: "23-ton",
    slug: "23-ton",
    tonnageLabel: "23T",
    tonnageAbove: "23 Tonne Class",
    title: "23 Ton Forklift",
    homeSummary: "Maximum 23T capacity for major plant shifting and heavy industrial moves.",
    shortSummary:
      "Top-capacity 23-tonne diesel forklift in our fleet for moving the heaviest factory machinery, industrial vessels and major plant equipment.",
    mediaKey: "fleet23t",
    whatsappPreset:
      "Hi, I would like to enquire about renting the 23-tonne forklift for heavy machinery shifting. Could you assist me?",
    specs: {
      brand: "TCM",
      model: "FD230-2",
      ratedCapacity: "23,000 kg (nominal)",
      loadCentre: "[Verify Spec — e.g. 900 mm / 1,200 mm]",
      maxLiftHeight: "[Verify Mast Lift Height]",
      mastType: "[Verify Mast Configuration]",
      fuelType: "Diesel",
      forkDimensions: "[Verify Fork Length & Section]",
      equipmentDimensions: "[Verify Overall L × W × H]",
      rentalArrangements: "Daily & Monthly Rental",
    },
    suitableApplications: [
      "Heavy plant machinery shifting and complete production line moves",
      "Extra-heavy presses, boilers, transformers and industrial vessels",
      "Direct low-loader transfer and precision factory floor positioning",
      "High-tonnage industrial projects across Selangor and the Klang Valley",
    ],
    notes: FORKLIFT_SELECTION_NOTE,
  },
];
