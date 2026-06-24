import { ShieldCheck, Volume2, Wind, Droplets, Lock, Thermometer, Sparkles, type LucideIcon } from "lucide-react";

export const SITE = {
  name: "INFENSOL",
  tagline: "German Fenestration Systems",
  fullName: "Innovative Fenestration Solutions",
  upvcUrl: "https://koemmerling.co.in/",
  aluminiumUrl: "https://koemmerlingaluminium.com/",
  phones: ["9900716198", "9632301790"],
  whatsapp: "919900716198",
  office: {
    label: "Office — Bangalore",
    lines: ["No. 19, Workspring, Primrose Road,", "Ashok Nagar, Off MG Road,", "Bangalore 560025"],
  },
  factory: {
    label: "Factory",
    lines: ["10A, Sector 2, Phase 1,", "Bidadi Industrial Area,", "Bangalore 562109"],
  },
};

export const NAV_LINKS = [
  { label: "Home", to: "/" as const, type: "route" as const },
  { label: "About", to: "/about" as const, type: "route" as const },
  { label: "Koemmerling uPVC", to: SITE.upvcUrl, type: "external" as const },
  { label: "Koemmerling Aluminium Systems", to: SITE.aluminiumUrl, type: "external" as const },
  { label: "Contact Us", to: "/contact" as const, type: "route" as const },
];

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const FEATURES: Feature[] = [
  {
    icon: Wind,
    title: "High Wind Load Performance",
    description:
      "KÖMMERLING's high wind load performance brings calm days even during typhoons. Installation in high-rise buildings has been remarkably successful.",
  },
  {
    icon: Volume2,
    title: "Sound Insulation",
    description:
      "Noise levels — especially in heavy traffic areas and near airports — are considerably decreased by combining uPVC profiles with specially insulating glass panes.",
  },
  {
    icon: Wind,
    title: "Air Tightness",
    description:
      "The scientific design of KÖMMERLING window systems avoids the penetration of outdoor air, keeping the home dust free.",
  },
  {
    icon: Droplets,
    title: "Water Tightness",
    description:
      "KÖMMERLING uPVC windows allow no water leakage, no matter how heavy the rainstorm. Even on the coastline they have proven their absolute effectiveness.",
  },
  {
    icon: Lock,
    title: "Security",
    description:
      "KÖMMERLING uPVC windows with intelligent multi-point locking systems offer superior, uncompromising security.",
  },
  {
    icon: Thermometer,
    title: "Thermal Insulation",
    description:
      "Tried and tested in tropical and cold areas, outstanding thermal insulation distinctly realises significant energy savings in both cold and warm weather.",
  },
  {
    icon: ShieldCheck,
    title: "Long Life & Low Maintenance",
    description:
      "No maintenance costs — profiles do not rot or corrode even in tropical and coastal conditions, requiring minimal care to keep frames in top condition.",
  },
  {
    icon: Sparkles,
    title: "Designed for Extreme Weather",
    description:
      "The highly developed material compound Komalit-Z is a high impact resistance material, specially made for tropical climates and extreme exposure.",
  },
];

export const TIMELINE = [
  { year: "1897", text: "Company founded by Karl Kömmerling" },
  { year: "1952", text: "Start-up of uPVC products manufacture" },
  { year: "1967", text: "Manufacture of uPVC window profiles and sheets" },
  { year: "2013", text: "uPVC profiles manufacturing begins in India" },
  { year: "2015", text: "INFENSOL formed in Mysore, distributing PAN India" },
];

export const STATS = [
  { value: 60, suffix: "+", label: "Countries supplied worldwide" },
  { value: 1897, suffix: "", label: "Heritage since", isYear: true },
  { value: 90, suffix: "%", label: "uPVC windows share in Germany" },
  { value: 100, suffix: "%", label: "PAN India distribution" },
];

export const VALUES = [
  { title: "Innovation in Design", text: "Continually aspiring to push the boundaries of fenestration engineering and aesthetics." },
  { title: "Integrity", text: "Integrity in all our dealings — the foundation of every partnership we build." },
  { title: "Outstanding Service", text: "An unrivalled level of expertise underpinned by exceptional technical and market knowledge." },
];
