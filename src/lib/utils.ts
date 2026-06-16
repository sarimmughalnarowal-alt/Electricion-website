import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BUSINESS_NAME = "Volt Masters Electric";
export const BUSINESS_CITY = "Austin, TX";
export const BUSINESS_PHONE = "(512) 555-0199";
export const BUSINESS_PHONE_HREF = "tel:+15125550199";
export const BUSINESS_EMAIL = "info@voltmasterselectric.com";
export const BUSINESS_LICENSE = "TX-ELEC-#EC-0012345";
export const BUSINESS_ADDRESS = "1234 Bolt Ave, Austin, TX 78701";
export const WHATSAPP_NUMBER = "15125550199";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi!%20I%20need%20an%20electrician%20in%20Austin.`;

export const SERVICES = [
  {
    id: "panel-upgrades",
    icon: "FaBolt",
    title: "Main Panel Upgrades",
    shortDesc: "200A service upgrades, meter base replacements, and full electrical panel replacements.",
    fullDesc:
      "We specialize in upgrading outdated main electrical panels to modern 200-amp service centers. Whether your home has Federal Pacific, Zinsco, or fuse-based panels, we provide safe, code-compliant replacements backed by our workmanship guarantee.",
    price: "Starting at $1,200",
  },
  {
    id: "ev-charging",
    icon: "FaChargingStation",
    title: "EV Charger Installation",
    shortDesc: "Level 1 & Level 2 home charger installation for all major EV brands.",
    fullDesc:
      "Future-proof your home with a dedicated EV charging circuit. We install NEMA 14-50 outlets and hardwired Level 2 EVSE stations compatible with Tesla, Ford, Rivian, Chevy, BMW, and all other electric vehicles.",
    price: "Starting at $450",
  },
  {
    id: "rewiring",
    icon: "FaNetworkWired",
    title: "Whole-Home Rewiring",
    shortDesc: "Complete rewiring for older homes with knob-and-tube or aluminum wiring.",
    fullDesc:
      "Protect your family from fire hazards caused by outdated wiring. Our certified electricians will replace knob-and-tube or aluminum wiring with modern copper wiring, meeting all National Electrical Code (NEC) standards.",
    price: "Free Estimate",
  },
  {
    id: "lighting",
    icon: "FaLightbulb",
    title: "Lighting & Smart Home",
    shortDesc: "Recessed lighting, dimmer switches, smart home wiring, and ceiling fans.",
    fullDesc:
      "Transform your space with custom lighting designs. From recessed LED installations to smart home automation wiring, we deliver energy-efficient solutions that enhance both functionality and ambiance.",
    price: "Starting at $150/fixture",
  },
  {
    id: "generators",
    icon: "FaServer",
    title: "Generator Installation",
    shortDesc: "Standby and portable generator hookups with automatic transfer switches.",
    fullDesc:
      "Never lose power during an outage again. We install whole-home standby generators and portable generator hookup systems with automatic transfer switches, keeping your family safe and comfortable year-round.",
    price: "Starting at $2,500",
  },
  {
    id: "commercial",
    icon: "FaBuilding",
    title: "Commercial Electrical",
    shortDesc: "Tenant buildouts, 3-phase power, code inspections, and commercial upgrades.",
    fullDesc:
      "From retail buildouts to office renovations, our commercial division handles projects of any scale. We work with general contractors, property managers, and business owners to deliver on-time, on-budget electrical solutions.",
    price: "Custom Quote",
  },
];

export const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    location: "Austin, TX",
    stars: 5,
    text: "Volt Masters came out same day and fixed our panel issue that two other companies couldn't figure out. Honest pricing, clean work, and they even vacuumed up after themselves. 10/10!",
    service: "Panel Upgrade",
    avatar: "SM",
  },
  {
    name: "James Rodriguez",
    location: "Round Rock, TX",
    stars: 5,
    text: "Had my Tesla Wall Connector installed last week. The guys were professional, fast, and explained everything clearly. The price was fair and the work was spotless. Highly recommend!",
    service: "EV Charger Install",
    avatar: "JR",
  },
  {
    name: "Linda Chen",
    location: "Cedar Park, TX",
    stars: 5,
    text: "Called them at 11 PM when my house lost power on one side. They answered immediately and had a technician here within an hour. Fixed a dangerous wiring fault. Absolute lifesavers.",
    service: "Emergency Service",
    avatar: "LC",
  },
  {
    name: "Tom Wallace",
    location: "Georgetown, TX",
    stars: 5,
    text: "Rewired our 1960s home completely. The crew was incredibly respectful of our space, covered everything in plastic, and finished 2 days ahead of schedule. Passed inspection first try!",
    service: "Whole-Home Rewiring",
    avatar: "TW",
  },
  {
    name: "Maria Santos",
    location: "Pflugerville, TX",
    stars: 5,
    text: "The whole-home generator install was handled flawlessly. They coordinated with the gas company and permit office on our behalf. Total stress-free experience from start to finish.",
    service: "Generator Install",
    avatar: "MS",
  },
  {
    name: "Derek Johnson",
    location: "Buda, TX",
    stars: 5,
    text: "Upgraded our small restaurant from 100A to 400A 3-phase service. They worked overnight to minimize downtime and were back on time the next morning. Outstanding commercial crew.",
    service: "Commercial Upgrade",
    avatar: "DJ",
  },
];

export const CERTIFICATIONS = [
  { title: "Licensed Master Electrician", subtitle: "State of Texas", icon: "FaCertificate" },
  { title: "OSHA 10 Certified", subtitle: "Safety Training", icon: "FaShieldAlt" },
  { title: "NFPA Member", subtitle: "Nat. Fire Protection Assoc.", icon: "FaFire" },
  { title: "IAEI Member", subtitle: "Intl. Assoc. of Elec. Inspectors", icon: "FaCheckCircle" },
  { title: "BBB A+ Rated", subtitle: "Better Business Bureau", icon: "FaStar" },
  { title: "HomeAdvisor Elite", subtitle: "Top Rated Pro", icon: "FaThumbsUp" },
];

export const SERVICE_AREAS = [
  "Austin", "Round Rock", "Cedar Park", "Georgetown", "Pflugerville",
  "Kyle", "Buda", "Leander", "Manor", "Hutto", "Taylor", "Bastrop",
];
