export type BuildCategory = "Solar" | "Inverters" | "Electrical" | "Commercial";
export type PublishStatus = "published" | "draft";

export interface CmsBuild {
  id: string;
  title: string;
  role: string;
  location: string;
  category: BuildCategory;
  year: string;
  status: PublishStatus;
  image: string;
  inverterSpec: string;
  storageSpec: string;
  solarSpec: string;
  outcomeMetric: string;
  summary: string;
  constraints: string;
  engineeringDecisions: string;
  updatedAt: string;
}

export interface CmsProfile {
  fullName: string;
  title: string;
  location: string;
  bio: string;
  portraitUrl: string;
  email: string;
  phone: string;
  companyName: string;
  companyUrl: string;
  kwCommissioned: string;
  systemsBuilt: string;
  yearsExperience: string;
  earthTarget: string;
}

export interface CmsMilestone {
  id: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface CmsState {
  profile: CmsProfile;
  builds: CmsBuild[];
  milestones: CmsMilestone[];
  credentials: string[];
}

export const PRESET_IMAGES = [
  { label: "10 kVA Hybrid Wall", url: "./images/hero-inverter-wall.jpg" },
  { label: "Rooftop Solar Array", url: "./images/project-rooftop-solar.jpg" },
  { label: "3-Phase DB Panel", url: "./images/project-db-wiring.jpg" },
  { label: "5 kVA Compact Build", url: "./images/project-5kva-compact.jpg" },
];

export const INITIAL_CMS_STATE: CmsState = {
  profile: {
    fullName: "Engr. Aderoju Oluwatosin Olawuyi",
    title: "Founder & CEO · Electrical & Solar Systems Engineer",
    location: "New Garage, Ibadan · Lagos & Southwest Nigeria",
    bio: "Professionally trained electrical engineer and Founder of Aderoju Energy Systems LTD. Since 2018, I have designed and commissioned hybrid, off-grid, and on-grid solar plants, lithium and tubular inverter systems, switchboard upgrades, and smart electrical installations across Ibadan, Lagos, Ogbomoso, and Abeokuta.",
    portraitUrl: "./images/aderoju-portrait.png",
    email: "aomecontractors@gmail.com",
    phone: "+234 813 546 3210",
    companyName: "Aderoju Energy Systems LTD",
    companyUrl: "https://www.aderojuenergy.com/",
    kwCommissioned: "420+ kW",
    systemsBuilt: "160+",
    yearsExperience: "8+ Years",
    earthTarget: "< 2 Ω",
  },
  builds: [
    {
      id: "bld-1",
      title: "10 kVA Dual-Inverter Residential Hybrid Plant",
      role: "Lead Design & Commissioning",
      location: "Lekki Phase 1, Lagos",
      category: "Solar",
      year: "2026",
      status: "published",
      image: "./images/hero-inverter-wall.jpg",
      inverterSpec: "10 kVA Hybrid",
      storageSpec: "15.36 kWh LiFePO4",
      solarSpec: "12 × 550W (6.6 kWp)",
      outcomeMetric: "82% less diesel runtime",
      summary:
        "Symmetrical dual-inverter and lithium wall build replacing daily diesel generation for a 5-bedroom duplex.",
      constraints:
        "Tight utility wall, wild estate voltage swings (165V-255V), and overnight 2x 1.5 HP inverter AC load.",
      engineeringDecisions:
        "Dual 6-panel MPPT strings, 3x 5.12 kWh closed-loop BMS lithium modules, and Schneider Class-II AC/DC SPD.",
      updatedAt: "Today, 09:15",
    },
    {
      id: "bld-2",
      title: "15 kVA Three-Phase Medical Clinic Solar Build",
      role: "Principal Systems Engineer",
      location: "Ikeja GRA, Lagos",
      category: "Commercial",
      year: "2026",
      status: "published",
      image: "./images/project-rooftop-solar.jpg",
      inverterSpec: "15 kVA 3-Phase",
      storageSpec: "20.48 kWh LiFePO4",
      solarSpec: "18 × 550W (9.9 kWp)",
      outcomeMetric: "0 lab resets in 8 months",
      summary:
        "Three-phase UPS-grade hybrid solar plant powering sensitive hematology analyzers and cold-chain storage.",
      constraints:
        "4-second manual changeover dropouts reset laboratory analyzers mid-run.",
      engineeringDecisions:
        "10ms static transfer three-phase hybrid inverter, clean-earth medical sub-board, and 9.9 kWp roof array.",
      updatedAt: "Yesterday",
    },
    {
      id: "bld-3",
      title: "Corporate Floor Three-Phase Distribution Rebuild",
      role: "Lead Electrical Engineer",
      location: "Victoria Island, Lagos",
      category: "Electrical",
      year: "2025",
      status: "published",
      image: "./images/project-db-wiring.jpg",
      inverterSpec: "100A 3-Phase Main",
      storageSpec: "40kA Surge + Earth",
      solarSpec: "24 Labeled Circuits",
      outcomeMetric: "74% lower neutral current",
      summary:
        "Full panel rebuild, ferruled dressing, and phase load rebalancing for a 4,200 sq ft commercial office floor.",
      constraints:
        "Unlabeled legacy breakers, hot neutral lugs, and daily trips when office ACs cycled on.",
      engineeringDecisions:
        "36-way Schneider DIN board, bootlace ferrules, 40kA Type-2 SPD, and active R/Y/B phase balancing.",
      updatedAt: "3 days ago",
    },
    {
      id: "bld-4",
      title: "5 kVA Home Office Lithium & Solar Retrofit",
      role: "Systems Architect & Installer",
      location: "Bodija, Ibadan",
      category: "Inverters",
      year: "2025",
      status: "draft",
      image: "./images/project-5kva-compact.jpg",
      inverterSpec: "5 kVA Hybrid",
      storageSpec: "5.12 kWh LiFePO4",
      solarSpec: "6 × 550W (3.3 kWp)",
      outcomeMetric: "16+ hrs quiet night backup",
      summary:
        "Compact 48V LiFePO4 hybrid upgrade with separated backup circuits for a remote engineering office.",
      constraints:
        "Previous tubular bank failed in 14 months due to kitchen sockets left on the inverter bus.",
      engineeringDecisions:
        "Dedicated 6-way backup sub-board, closed-loop BMS lithium wall module, and 6 rooftop 550W panels.",
      updatedAt: "Draft · Unsaved",
    },
  ],
  milestones: [
    {
      id: "ms-1",
      period: "2021 — Present",
      role: "Founder & CEO",
      organization: "Aderoju Energy Systems LTD (New Garage, Ibadan)",
      summary:
        "Leading hybrid, off-grid, and on-grid solar power systems, lithium & tubular inverter installations, switchboard upgrades, and smart electrical engineering across Ibadan, Lagos, Ogbomoso, and Abeokuta.",
    },
    {
      id: "ms-2",
      period: "2018 — 2021",
      role: "Founder & Principal Electrical Engineer",
      organization: "Aderoju Electrical/Mechanical Contractor",
      summary:
        "Delivered residential and commercial conduit wiring, generator automatic changeover panels, inverter backup, and electrical fault diagnostics.",
    },
  ],
  credentials: [
    "COREN & NEMSA Aligned Installation Standards",
    "IEC 60364 Low-Voltage Electrical Safety Practices",
    "Deye & Victron Hybrid Inverter Commissioning",
    "LiFePO4 Closed-Loop BMS & DC Protection Design",
  ],
};

const STORAGE_KEY = "aderoju_cms_demo_v2";

export function loadCmsState(): CmsState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CMS_STATE;
    const parsed = JSON.parse(raw) as CmsState;
    if (!parsed || !Array.isArray(parsed.builds) || !parsed.profile) {
      return INITIAL_CMS_STATE;
    }
    return parsed;
  } catch {
    return INITIAL_CMS_STATE;
  }
}

export function saveCmsState(state: CmsState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function resetCmsState(): CmsState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return INITIAL_CMS_STATE;
}

export function createEmptyBuild(): CmsBuild {
  return {
    id: `bld-${Date.now()}`,
    title: "",
    role: "Lead Design & Commissioning",
    location: "Lagos",
    category: "Solar",
    year: String(new Date().getFullYear()),
    status: "published",
    image: PRESET_IMAGES[0].url,
    inverterSpec: "5 kVA Hybrid",
    storageSpec: "5.12 kWh LiFePO4",
    solarSpec: "8 × 550W (4.4 kWp)",
    outcomeMetric: "24/7 Backup Power",
    summary: "",
    constraints: "",
    engineeringDecisions: "",
    updatedAt: "Just now",
  };
}
