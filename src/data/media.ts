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
  "fire-alarm-and-pa-systems": "/images/fire-alarm-systems.jpg",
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

  if (service.slug === "it-products-and-supply" && /parts|peripherals|storage/.test(text)) {
    return "/images/computer-parts-peripherals.jpg";
  }
  if (service.slug === "it-products-and-supply" && /desktop|laptop|computer|workstation/.test(text)) {
    return "/images/desktops-laptops-workstations.jpg";
  }
  if (service.slug === "it-products-and-supply" && /ups/.test(text)) {
    return "/images/ups-systems-lineup.jpg";
  }
  if (/printer/.test(text) && /ups/.test(text) && /repair/.test(text)) {
    return "/images/printer-scanner-monitor-ups-repair.jpg";
  }
  if (/ups.*network.*maintenance/.test(text)) {
    return "/images/ups-network-maintenance.jpg";
  }
  if (/power distribution units|\bpdu\b/.test(text)) {
    return "/images/power-distribution-units-rack.jpg";
  }
  if (/ups supply, installation and repair enquiries/.test(text)) {
    return "/images/ups-supply-installation-repair.jpg";
  }
  if (/single- and three-phase ups systems/.test(text)) {
    return "/images/single-three-phase-ups.jpg";
  }
  if (/ups|\bpower\b|battery|\bpdu\b/.test(text)) return powerImage;
  if (/printer servicing.*chip-level/.test(text)) {
    return "/images/printer-servicing-chip-level.jpg";
  }
  if (/printer|copier|scanner|\bprint\b/.test(text)) {
    return /copier/.test(text) ? "/images/copier-support.webp" : printerImage;
  }
  if (/biometric attendance systems/.test(text)) {
    return "/images/biometric-attendance-modern.jpg";
  }
  if (/access.control systems/.test(text)) {
    return "/images/access-control-systems.jpg";
  }
  if (/attendance and security equipment enquiries/.test(text)) {
    return "/images/attendance-security-enquiries.jpg";
  }
  if (/biometric|attendance|access.control/.test(text)) return biometricImage;
  if (/cat5|cat6|wired.network/.test(text)) {
    return "/images/wired-networks-cabling.jpg";
  }
  if (/wi.fi|wireless.network/.test(text)) {
    return "/images/wireless-wifi-access-points.jpg";
  }
  if (/remote.network.*monitoring|network.management.and.monitoring/.test(text)) {
    return "/images/remote-network-monitoring.jpg";
  }
  if (/\blan\b.*\bman\b.*\bwan\b/.test(text)) {
    return "/images/lan-man-wan-configuration.jpg";
  }
  if (/router.*switch.*troubleshooting|network.module.troubleshooting/.test(text)) {
    return "/images/router-switch-troubleshooting.jpg";
  }
  if (/firewall|proxy/.test(text)) {
    return "/images/firewall-proxy-configuration.jpg";
  }
  if (/server.*lan.*maintenance/.test(text)) {
    return "/images/server-lan-maintenance.jpg";
  }
  if (/local area network/.test(text)) {
    return "/images/local-area-network-lan.jpg";
  }
  if (/wide area network/.test(text)) {
    return "/images/wide-area-network-wan.jpg";
  }
  if (/network design.*installation/.test(text)) {
    return "/images/network-design-installation.jpg";
  }
  if (/network maintenance and troubleshooting/.test(text)) {
    return "/images/network-maintenance-troubleshooting.jpg";
  }
  if (/network infrastructure support/.test(text)) {
    return "/images/network-infrastructure-support.jpg";
  }
  if (/cloud networking and network security/.test(text)) {
    return "/images/cloud-networking-security.jpg";
  }
  if (/network|\blan\b|\bman\b|\bwan\b|wi.fi|wireless|cabling|ethernet|router|switch|firewall|proxy/.test(text)) {
    return networkImage;
  }
  if (/hd cctv cameras/.test(text)) {
    return "/images/hd-cctv-cameras.png";
  }
  if (/cctv|camera|\bdvr\b|\bnvr\b|surveillance/.test(text)) return "/images/cctv-systems.webp";
  if (service.slug === "fire-alarm-and-pa-systems" && /installation.*support/.test(text)) {
    return "/images/fire-installation-support.jpg";
  }
  if (/public.address|\bpa\b/.test(text) && !/fire/.test(text)) {
    return "/images/public-address-systems.jpg";
  }
  if (/fire|public.address|\bpa\b/.test(text)) return "/images/fire-alarm-systems.jpg";
  if (/manpower supply enquiries/.test(text)) {
    return "/images/manpower-supply-enquiries.jpg";
  }
  if (/skilled workforce requirements/.test(text)) {
    return "/images/skilled-workforce-requirements.jpg";
  }
  if (/role and organizational requirement discussions/.test(text)) {
    return "/images/role-organizational-discussions.jpg";
  }
  if (/manpower|workforce|skilled|\brole\b/.test(text)) return manpowerImage;
  if (/educational and classroom/.test(text)) {
    return "/images/educational-classroom-panel.jpg";
  }
  if (/presentation and meeting/.test(text)) {
    return "/images/presentation-meeting-panel.jpg";
  }
  if (/professional audio systems/.test(text)) {
    return "/images/professional-audio-systems-studio.jpg";
  }
  if (/meeting.room solutions/.test(text)) {
    return "/images/meeting-room-solutions.jpg";
  }
  if (/interactive|panel|display|video.conference|audio|collaboration|meeting|classroom|presentation/.test(text)) {
    return meetingImage;
  }
  if (/operating system|debugging|virus/.test(text)) {
    return "/images/os-debugging-virus-removal.jpg";
  }
  if (/data.recovery/.test(text)) {
    return "/images/hard-drive-data-recovery.jpg";
  }
  if (/remote.management|monitoring.support/.test(text)) {
    return "/images/remote-management-monitoring.jpg";
  }
  if (/computer.*desktop.*laptop.*maintenance/.test(text)) {
    return "/images/computer-desktop-laptop-maintenance.jpg";
  }
  if (service.slug === "cctv-and-surveillance" && /installation.*troubleshooting.*maintenance/.test(text)) {
    return "/images/cctv-installation-maintenance.jpg";
  }
  if (/computer|desktop|laptop|hardware|upgrade|software|virus|data.recovery|troubleshooting|repair|technician|remote.management/.test(text)) {
    return repairImage;
  }
  if (/cloud infrastructure management/.test(text)) {
    return "/images/cloud-infrastructure-management.jpg";
  }
  if (/hybrid and virtual infrastructure planning/.test(text)) {
    return "/images/hybrid-virtual-planning.jpg";
  }
  if (/cloud migration support/.test(text)) {
    return "/images/cloud-migration-support.jpg";
  }
  if (/thin.client/.test(text)) {
    return "/images/thin-client-solutions.jpg";
  }
  if (/virtualization.*vpn|vpn-related/.test(text)) {
    return "/images/virtualization-vpn-solutions.jpg";
  }
  if (/infrastructure optimization/.test(text)) {
    return "/images/infrastructure-optimization.jpg";
  }
  if (/storage solutions and storage consolidation/.test(text)) {
    return "/images/storage-solutions-consolidation.jpg";
  }
  if (/data.center infrastructure/.test(text)) {
    return "/images/data-center-infrastructure-hall.jpg";
  }
  if (/related server and storage/.test(text)) {
    return "/images/related-server-storage.jpg";
  }
  if (/cloud|server|storage|data.center|virtual|thin.client/.test(text)) return infrastructureImage;

  return serviceImage(service);
}

export function industryImage(group: IndustryGroup) {
  const title = group.title.toLowerCase();
  if (title.includes("government")) return "/images/government-public-sector.jpg";
  if (title.includes("manufacturing")) return "/images/manufacturing-industrial.jpg";
  if (title.includes("infrastructure") || title.includes("service")) return "/images/infrastructure-service-sectors.jpg";
  if (title.includes("corporate")) return "/images/corporate-private-sectors.jpg";
  return "/images/team-workspace.webp";
}

export function productImage(product: Product) {
  const images: Record<string, string> = {
    "desktop-computers": "/images/team-workspace.webp",
    laptops: "/images/laptops.jpg",
    servers: infrastructureImage,
    workstations: "/images/workstations.jpg",
    printers: printerImage,
    copiers: "/images/copier-support.webp",
    scanners: "/images/scanners.jpg",
    "ups-systems": "/images/ups-systems.jpg",
    "computer-components": "/images/hero-workspace.webp",
    "hard-drives-and-storage-accessories": "/images/hard-drives-and-storage-accessories.jpg",
    "computer-peripherals": "/images/computer-peripherals.jpg",
    "network-equipment": networkImage,
    "hd-and-ip-cctv-cameras": "/images/cctv-systems.webp",
    "dvr-and-nvr-systems": "/images/dvr-and-nvr-systems.jpg",
    "biometric-attendance-systems": "/images/biometric-attendance-systems.webp",
    "access-control-equipment": "/images/access-control-equipment.jpg",
    "fire-alarm-equipment": "/images/fire-alarm-equipment.jpg",
    "public-address-equipment": "/images/public-address-equipment.jpg",
    "interactive-panels": "/images/interactive-panels.jpg",
    "video-conferencing-systems": "/images/video-conferencing-systems.jpg",
    "professional-audio-systems": "/images/professional-audio-systems.jpg",
    "video-door-phones": "/images/video-door-phones.jpg",
    "server-racks": "/images/related-server-storage.jpg",
    "power-distribution-units": "/images/power-distribution-units.jpg",
    "data-center-infrastructure": "/images/data-center-infrastructure-hall.jpg",
    "software-licensing": "/images/software-licensing.jpg",
    tablets: "/images/tablet-pcs.webp",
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
