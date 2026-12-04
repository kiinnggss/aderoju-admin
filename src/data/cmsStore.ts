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
  { label: "Hybrid Solar System", url: "./images/real-hybrid-solar.jpg" },
  { label: "Inverter & Battery Bank", url: "./images/real-inverter-bank.jpg" },
  { label: "Switchboard Upgrade", url: "./images/real-switchboard.jpg" },
  { label: "ATS Changeover Panel", url: "./images/real-ats-changeover.jpg" },
  { label: "Smart Home Lighting", url: "./images/real-smart-lighting.jpg" },
];

export const INITIAL_CMS_STATE: CmsState = {
  profile: {
    fullName: "Engr. Aderoju Oluwatosin Olawuyi",
    title: "Electrical & Solar Systems Engineer",
    location: "New Garage, Ibadan, Oyo State · Lagos, Ogbomoso & Abeokuta",
    bio: "Professionally trained electrical engineer and Founder of Aderoju Energy Systems LTD. Since 2018, I have led residential and commercial solar power builds, lithium and tubular inverter installations, switchboard upgrades, smart home lighting, and automatic changeover systems across Southwest Nigeria.",
    portraitUrl: "./images/aderoju-portrait.png",
    email: "aomecontractors@gmail.com",
    phone: "+234 813 546 3210",
    companyName: "Aderoju Energy Systems LTD",
    companyUrl: "https://www.aderojuenergy.com/",
    kwCommissioned: "Since 2018",
    systemsBuilt: "8+ Years",
    yearsExperience: "Ibadan · Lagos",
    earthTarget: "24/7",
  },
  builds: [
    {
      id: "bld-1",
      title: "Hybrid, Off-Grid & On-Grid Solar Power Systems",
      role: "Lead Solar & Electrical Engineer",
      location: "Ibadan & Lagos, Nigeria",
      category: "Solar",
      year: "2026",
      status: "published",
      image: "./images/real-hybrid-solar.jpg",
      inverterSpec: "Hybrid / Off-Grid",
      storageSpec: "Lithium & Tubular",
      solarSpec: "Monocrystalline PV",
      outcomeMetric: "Clean 24/7 Power",
      summary:
        "Turnkey hybrid, off-grid, and on-grid solar power systems designed to slash fuel bills and keep homes and businesses running continuously.",
      constraints:
        "High grid instability and rising diesel costs required dependable solar generation paired with safe surge protection.",
      engineeringDecisions:
        "Complete site sizing, PV string matching to hybrid MPPT inverters, lithium storage integration, and AC/DC protection with aftercare.",
      updatedAt: "Synced from aderojuenergy.com",
    },
    {
      id: "bld-2",
      title: "Lithium & Tubular Inverter Backup Installations",
      role: "Founder & Principal Engineer",
      location: "New Garage, Ibadan & Oyo State",
      category: "Inverters",
      year: "2026",
      status: "published",
      image: "./images/real-inverter-bank.jpg",
      inverterSpec: "Pure Sine Inverter",
      storageSpec: "Lithium / Tubular",
      solarSpec: "Solar-Ready Bus",
      outcomeMetric: "Uninterrupted Backup",
      summary:
        "Professionally sized inverter and battery backup systems engineered for fast recovery, clean circuit separation, and long battery life.",
      constraints:
        "Clients needed quiet, reliable backup without premature battery degradation from overloaded circuits.",
      engineeringDecisions:
        "Measured appliance loads before sizing, separated heavy loads, calibrated charge profiles for lithium or tubular banks.",
      updatedAt: "Synced from aderojuenergy.com",
    },
    {
      id: "bld-3",
      title: "Switchboard Upgrades, Wiring & Load Balancing",
      role: "Lead Electrical Engineer",
      location: "Ibadan, Lagos & Abeokuta",
      category: "Electrical",
      year: "2025",
      status: "published",
      image: "./images/real-switchboard.jpg",
      inverterSpec: "DB Retrofit",
      storageSpec: "Surge Protection",
      solarSpec: "Balanced Phases",
      outcomeMetric: "Code-Compliant Safety",
      summary:
        "Distribution board retrofits, conduit and surface wiring, surge protection, and phase load rebalancing for residential and commercial buildings.",
      constraints:
        "Aging panels, unbalanced loads, and missing surge protection caused frequent breaker trips.",
      engineeringDecisions:
        "Upgraded switchboards with modern circuit breakers and surge arrestors, rebalanced phases, and delivered clean conduit wiring.",
      updatedAt: "Synced from aderojuenergy.com",
    },
    {
      id: "bld-4",
      title: "Generator Installation, Automatic Changeover & Smart Controls",
      role: "Founder & Principal Engineer",
      location: "Ibadan, Lagos & Ogbomoso",
      category: "Commercial",
      year: "2025",
      status: "published",
      image: "./images/real-ats-changeover.jpg",
      inverterSpec: "5–500 kVA ATS",
      storageSpec: "Phase Protection",
      solarSpec: "Hybrid Integration",
      outcomeMetric: "Zero-Delay Transfer",
      summary:
        "Standby generator integration (5 kVA to 500 kVA) with motorized automatic transfer switches, phase-failure protection, and smart lighting controls.",
      constraints:
        "Sites needed seamless automatic switching between utility grid, solar/inverter, and standby generators.",
      engineeringDecisions:
        "Built contactor and motorized-breaker ATS panels with phase-failure protection, hybrid integration, and Certificate of Compliance handover.",
      updatedAt: "Synced from aderojuenergy.com",
    },
  ],
  milestones: [
    {
      id: "ms-1",
      period: "2021 — Present",
      role: "Founder & CEO",
      organization: "Aderoju Energy Systems LTD (New Garage, Ibadan, Oyo State)",
      summary:
        "Expanded into Aderoju Energy Systems LTD, delivering hybrid, off-grid, and on-grid solar power systems, lithium and tubular inverters, switchboard upgrades, smart home lighting, CCTV, solar water pumps, and 5–500 kVA ATS installations.",
    },
    {
      id: "ms-2",
      period: "2018 — 2021",
      role: "Founder & Principal Electrical Engineer",
      organization: "Aderoju Electrical/Mechanical Contractor",
      summary:
        "Founded Aderoju Electrical/Mechanical Contractor, delivering code-compliant conduit and surface wiring, switchboard design, and backup power systems.",
    },
  ],
  credentials: [
    "Professionally Trained Electrical Engineer (Active Since 2018)",
    "Licensed Electricians & Certified Solar Installation Standards",
    "Hybrid, Off-Grid & On-Grid Solar Commissioning",
    "Switchboard Retrofits, Surge Protection & Load Balancing",
    "5 kVA – 500 kVA Generator & Automatic Changeover (ATS) Compliance",
    "24/7 Electrical Fault Diagnosis, Smart Lighting & Preventative Maintenance",
  ],
};

const STORAGE_KEY = "aderoju_cms_demo_v4";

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
    role: "Founder & Principal Engineer",
    location: "Ibadan / Lagos",
    category: "Solar",
    year: String(new Date().getFullYear()),
    status: "published",
    image: PRESET_IMAGES[0].url,
    inverterSpec: "Hybrid Inverter",
    storageSpec: "Lithium / Tubular",
    solarSpec: "Monocrystalline PV",
    outcomeMetric: "24/7 Reliable Power",
    summary: "",
    constraints: "",
    engineeringDecisions: "",
    updatedAt: "Just now",
  };
}
