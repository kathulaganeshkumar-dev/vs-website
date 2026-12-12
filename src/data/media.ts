import type { Service } from "./services";
import type { IndustryGroup } from "./industries";
import type { Product } from "./products";

const infrastructureImage = "/images/server-rack.webp";
const teamImage = "/images/team-workspace.webp";
const printerImage = "/images/printer-office.webp";
const networkImage = "/images/network-switch.webp";
const powerImage = "/images/ups-server-room.jpg";
const repairImage = "/images/computer-repair.webp";
const biometricImage = "/images/biometric-attendance.jpg";
const manpowerImage = "/images/manpower-workers.webp";
const meetingImage = "/images/meeting-display.webp";

const serviceImages: Record<string, string> = {
  "it-products-and-supply": "/images/hero-workspace.webp",
  "computer-maintenance-and-repair": repairImage,
  "network-installation-and-maintenance": "/images/network-installation-team.webp",
  "annual-maintenance-contracts": "/images/annual-maintenance-workshop.webp",
  "networking-solutions": "/images/networking-solutions-team.webp",
  "cctv-and-surveillance": "/images/cctv-installation-team.webp",
  "fire-alarm-and-pa-systems": "/images/fire-alarm-systems.webp",
  "biometric-attendance-and-access-control": "/images/biometric-access-installation.webp",
  "cloud-managed-services": "/images/cloud-managed-services-diagram.svg",
  "server-and-storage-solutions": infrastructureImage,
  "interactive-panels": meetingImage,
  "enterprise-av-and-collaboration": "/images/enterprise-av-collaboration-room.webp",
  "data-center-and-power-solutions": powerImage,
  "manpower-supply": manpowerImage,
  "printer-copier-ups-services": printerImage,
};

export function serviceImage(service: Service) {
  return serviceImages[service.slug] ?? service.image ?? teamImage;
}

export function serviceCapabilityImage(service: Service, capability: string) {
  const text = capability.toLowerCase();

  if (service.slug === "it-products-and-supply" && /desktop|laptop|computer|workstation/.test(text)) {
    return "/images/hero-workspace.webp";
  }
  if (/ups|power|battery|\bpdu\b/.test(text)) return powerImage;
  if (/printer|copier|scanner|\bprint\b/.test(text)) {
    return /copier/.test(text) ? "/images/copier-support.webp" : printerImage;
  }
  if (/biometric|attendance|access.control/.test(text)) return biometricImage;
  if (/network|\blan\b|\bman\b|\bwan\b|wi.fi|wireless|cabling|ethernet|router|switch|firewall|proxy/.test(text)) {
    return networkImage;
  }
  if (/cctv|camera|\bdvr\b|\bnvr\b|surveillance/.test(text)) return "/images/cctv-systems.webp";
  if (/fire|public.address|\bpa\b/.test(text)) return "/images/fire-alarm-systems.webp";
  if (/manpower|workforce|skilled|\brole\b/.test(text)) return manpowerImage;
  if (/interactive|panel|display|video.conference|audio|collaboration|meeting|classroom|presentation/.test(text)) {
    return meetingImage;
  }
  if (/computer|desktop|laptop|hardware|upgrade|software|virus|data.recovery|troubleshooting|repair|technician|remote.management/.test(text)) {
    return repairImage;
  }
  if (/cloud|server|storage|data.center|virtual|thin.client/.test(text)) return infrastructureImage;

  return serviceImage(service);
}

export function industryImage(group: IndustryGroup) {
  const title = group.title.toLowerCase();
  if (title.includes("government")) return "/images/hero-workspace.webp";
  if (title.includes("manufacturing")) return "/images/copier-support.webp";
  if (title.includes("infrastructure") || title.includes("service")) return "/images/cctv-systems.webp";
  if (title.includes("corporate")) return infrastructureImage;
  return "/images/team-workspace.webp";
}

export function productImage(product: Product) {
  const images: Record<string, string> = {
    "desktop-computers": "/images/team-workspace.webp",
    laptops: "/images/hero-workspace.webp",
    servers: infrastructureImage,
    workstations: "/images/team-workspace.webp",
    printers: printerImage,
    copiers: "/images/copier-support.webp",
    scanners: printerImage,
    "ups-systems": powerImage,
    "computer-components": "/images/hero-workspace.webp",
    "hard-drives-and-storage-accessories": infrastructureImage,
    "computer-peripherals": "/images/hero-workspace.webp",
    "network-equipment": networkImage,
    "hd-and-ip-cctv-cameras": "/images/cctv-systems.webp",
    "dvr-and-nvr-systems": "/images/cctv-systems.webp",
    "biometric-attendance-systems": biometricImage,
    "access-control-equipment": biometricImage,
    "fire-alarm-equipment": "/images/fire-alarm-systems.webp",
    "public-address-equipment": "/images/fire-alarm-systems.webp",
    "interactive-panels": meetingImage,
    "video-conferencing-systems": meetingImage,
    "professional-audio-systems": meetingImage,
    "video-door-phones": "/images/cctv-systems.webp",
    "server-racks": infrastructureImage,
    "power-distribution-units": powerImage,
    "data-center-infrastructure": infrastructureImage,
    "software-licensing": "/images/hero-workspace.webp",
    tablets: "/images/team-workspace.webp",
  };
  if (images[product.slug]) return images[product.slug];
  switch (product.category) {
    case "Print & scan": return printerImage;
    case "Networking":
    case "Power & components":
    case "Data center": return infrastructureImage;
    case "Security": return "/images/cctv-systems.webp";
    case "Meeting & learning":
    case "Software & licensing": return teamImage;
    default: return "/images/hero-workspace.webp";
  }
}
