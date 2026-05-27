// All business-specific content lives here. Swap this file + accent color for a new client.

export type Service = {
  title: string;
  desc: string;
  icon:
    | "Siren"
    | "Wrench"
    | "Flame"
    | "ShowerHead"
    | "Waves"
    | "ScanSearch"
    | "Thermometer";
};

export type Review = {
  name: string;
  neighborhood: string;
  body: string;
  stars: 1 | 2 | 3 | 4 | 5;
};

export type Stat = {
  value: number;
  suffix?: string;
  label: string;
  decimals?: number;
};

export const site = {
  name: "Redriver Plumbing & Heating",
  shortName: "REDRIVER",
  phoneDisplay: "(204) 555-0147",
  phoneHref: "tel:+12045550147",
  tagline: "When the water won't wait, neither do we.",
  subline:
    "24/7 emergency plumbing and heating across Winnipeg. Licensed, insured, and on the way.",
  about:
    "Twelve years serving Winnipeg homes and businesses. Licensed, insured, upfront pricing, no surprises.",
  licenseNo: "MB Lic. #PL-44829",
  hours: {
    emergency: "24/7 emergency service",
    office: "Office: Mon to Fri, 8am to 6pm",
  },
  accent: {
    css: "var(--bolt)",
    hex: "#FFD400",
  },
  stats: [
    { value: 12, label: "Years in Winnipeg" },
    { value: 4000, suffix: "+", label: "Jobs completed" },
    { value: 60, suffix: "min", label: "Average response" },
    { value: 4.9, decimals: 1, label: "Customer rating" },
  ] satisfies Stat[],
  services: [
    {
      title: "Emergency Plumbing",
      desc: "Burst pipes, no water, no hot water. We pick up the phone day or night.",
      icon: "Siren",
    },
    {
      title: "Drain & Sewer Cleaning",
      desc: "Backed-up sinks, slow tubs, main line clogs. Camera inspection on request.",
      icon: "Waves",
    },
    {
      title: "Water Heater Repair & Install",
      desc: "Tank and tankless, gas and electric. Same-day swap-outs when stocked.",
      icon: "Thermometer",
    },
    {
      title: "Leak Detection & Repair",
      desc: "Hidden leaks found without tearing up your walls or floors.",
      icon: "ScanSearch",
    },
    {
      title: "Sump Pumps & Flooding",
      desc: "Spring runoff, basement flooding, backup pumps and battery systems.",
      icon: "ShowerHead",
    },
    {
      title: "Furnace & Heating",
      desc: "Winnipeg winters are not the time to gamble. Tune-ups, repairs, installs.",
      icon: "Flame",
    },
    {
      title: "Fixtures & Toilet Install",
      desc: "Faucets, toilets, vanities, garburators. Clean work, no callbacks.",
      icon: "Wrench",
    },
  ] satisfies Service[],
  neighborhoods: [
    "Downtown Winnipeg",
    "St. Vital",
    "St. Boniface",
    "Transcona",
    "Charleswood",
    "East Kildonan",
    "West Kildonan",
    "Fort Garry",
    "Headingley",
    "River Heights",
    "Tuxedo",
    "St. James",
  ],
  reviews: [
    {
      name: "Megan",
      neighborhood: "St. Vital",
      stars: 5,
      body: "Pipe burst at 11pm on a Sunday. Tech was in our basement inside 40 minutes. Fair price, cleaned up after. These are the people you want in your phone.",
    },
    {
      name: "Daniel",
      neighborhood: "Transcona",
      stars: 5,
      body: "Hot water tank died the morning we had family flying in. Replaced same day, walked me through the warranty, never tried to upsell. Already booked them for a furnace tune-up.",
    },
    {
      name: "Priya",
      neighborhood: "Fort Garry",
      stars: 5,
      body: "Two other companies told me I needed to dig up the yard. Redriver found the leak with a camera in twenty minutes and fixed it for a quarter of the quote. Honest crew.",
    },
  ] satisfies Review[],
  trustMarquee: [
    "Licensed & Insured",
    "24/7 Emergency",
    "Upfront Pricing",
    "Satisfaction Guaranteed",
    "Local Winnipeg Crew",
  ],
  whyReasons: [
    {
      title: "Fast response, always",
      body: "Average 60-minute arrival across Winnipeg, no exceptions for nights or weekends.",
    },
    {
      title: "Upfront pricing, no surprises",
      body: "You see the number before we lift a wrench. No clock games, no fine print.",
    },
    {
      title: "Local, licensed, accountable",
      body: "Winnipeg-owned, fully licensed and insured, every job backed by a written guarantee.",
    },
  ],
} as const;

export type Site = typeof site;
