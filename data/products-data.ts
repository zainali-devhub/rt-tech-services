export type TechCategorySlug =
  | "all"
  | "workstations"
  | "peripherals"
  | "networking"
  | "licensing"

export type TechStockStatus = "Available" | "To Order" | "Rollout Kit"

export interface TechCatalogProduct {
  id: string
  sku: string
  sicCode: string
  name: string
  category: Exclude<TechCategorySlug, "all">
  categoryLabel: string
  unitFormat: string
  moqUnits: number
  seatTier: string
  availability: TechStockStatus
  compatibility: string
  image: string
  imageAlt: string
  description: string
  specs: string[]
}

export const techCategoryTabs: { id: TechCategorySlug; label: string }[] = [
  { id: "all", label: "All Hardware & Licenses" },
  { id: "workstations", label: "Laptops & Workstations" },
  { id: "peripherals", label: "Monitors & Docks" },
  { id: "networking", label: "Networking & Racks" },
  { id: "licensing", label: "Business Licensing" },
]

export const techCatalogProducts: TechCatalogProduct[] = [
  {
    id: "rt-wks-pro-14",
    sku: "RT-WKS-101",
    sicCode: "SIC 46510 / 47410",
    name: "14\" Enterprise Commercial Ultrabook",
    category: "workstations",
    categoryLabel: "Laptops & Workstations",
    unitFormat: "16GB / 32GB RAM · 512GB NVMe · UK Keyboard",
    moqUnits: 1,
    seatTier: "1–50+ Team Rollouts",
    availability: "Available",
    compatibility: "USB-C PD · Windows 11 Pro Ready",
    image: "/images/rt-hardware-dell.jpg",
    imageAlt: "Commercial business laptop docked to thin office monitor and wireless keyboard",
    description:
      "Lightweight commercial aluminum laptop configured for hybrid consulting, finance, and operations teams with full docking compatibility.",
    specs: [
      "Pre-verified UK charger & USB-C single-cable power delivery",
      "Available as individual specialist unit or fleet bundle",
      "Can ship pre-enrolled alongside endpoint security licenses",
    ],
  },
  {
    id: "rt-wks-dev-16",
    sku: "RT-WKS-105",
    sicCode: "SIC 46510 / 47410",
    name: "16\" Engineering & Analytics Mobile Workstation",
    category: "workstations",
    categoryLabel: "Laptops & Workstations",
    unitFormat: "32GB / 64GB RAM · 1TB NVMe · Anti-Glare QHD",
    moqUnits: 1,
    seatTier: "Engineering & Architecture Teams",
    availability: "Available",
    compatibility: "Thunderbolt 4 · Dual 4K Output",
    image: "/images/rt-hero-executive.jpg",
    imageAlt: "Executive dark walnut desk workstation with sleek silver commercial laptop",
    description:
      "High-memory mobile workstation spec built for local containers, data models, CAD tools, and multi-display engineering desks.",
    specs: [
      "Dual Thunderbolt / USB4 ports driving dual external monitors",
      "Commercial Pro OS build verified prior to handoff",
      "Optional hard-shell transit sleeve & extended warranty tier",
    ],
  },
  {
    id: "rt-wks-sff-desktop",
    sku: "RT-WKS-112",
    sicCode: "SIC 46510",
    name: "Compact Small-Form-Factor Office Desktop",
    category: "workstations",
    categoryLabel: "Laptops & Workstations",
    unitFormat: "SFF Chassis · Dual DisplayPort · Wired GbE",
    moqUnits: 3,
    seatTier: "Fixed Front-Desk & Ops Bays",
    availability: "To Order",
    compatibility: "VESA Mount · Dual 27\" Display Ready",
    image: "/images/rt-dev-workstation.jpg",
    imageAlt: "Clean software engineering desk workstation with computer and vertical monitor",
    description:
      "Space-saving commercial desktop units tailored for reception counters, warehouse terminals, and fixed administrative desks.",
    specs: [
      "Minimal acoustic footprint for open-plan offices",
      "Rear-chassis toolless access for future RAM/SSD expansion",
      "Compatible with standard dual-monitor arm setups",
    ],
  },
  {
    id: "rt-dsp-qhd-27",
    sku: "RT-DSP-201",
    sicCode: "SIC 46510 / 47410",
    name: "27\" QHD IPS USB-C Power Delivery Display",
    category: "peripherals",
    categoryLabel: "Monitors & Docks",
    unitFormat: "2560×1440 · Height/Pivot Stand · 65W–90W USB-C",
    moqUnits: 2,
    seatTier: "Standard Office Desk Kit",
    availability: "Available",
    compatibility: "Single-Cable Video + Power + USB Hub",
    image: "/images/rt-dual-monitors.jpg",
    imageAlt: "Contemporary modern office desks with dual white commercial displays on arms",
    description:
      "Flicker-free QHD commercial displays with built-in USB-C power delivery so laptops charge and output video through a single lead.",
    specs: [
      "100×100 VESA pattern ready for ergonomic monitor arms",
      "Matte anti-reflective panel coating for bright offices",
      "Bundled cleanly with 1m certified USB-C video leads",
    ],
  },
  {
    id: "rt-dsp-dock-kit",
    sku: "RT-DSP-208",
    sicCode: "SIC 46510 / 47410",
    name: "Universal Thunderbolt Dock + Wireless Desk Bundle",
    category: "peripherals",
    categoryLabel: "Monitors & Docks",
    unitFormat: "12-Port Dock + UK Wireless Keyboard & Precision Mouse",
    moqUnits: 2,
    seatTier: "Hot-Desk & New Starter Kits",
    availability: "Rollout Kit",
    compatibility: "macOS & Windows Enterprise USB-C",
    image: "/images/rt-workstation-studio.jpg",
    imageAlt: "Minimalist commercial desk with laptop stand, wireless keyboard, mouse, and headphones",
    description:
      "Complete one-box peripheral bundle standardising hot-desks and new-hire home setups with uniform ports and reliable wireless input.",
    specs: [
      "Supports dual 4K external monitors + Gigabit Ethernet",
      "Low-profile rechargeable UK ISO keyboard & ergonomic mouse",
      "Paired with acoustic conferencing headset option",
    ],
  },
  {
    id: "rt-net-poe-switch",
    sku: "RT-NET-301",
    sicCode: "SIC 46510 / 62090",
    name: "24-Port Managed Gigabit PoE+ Rack Switch",
    category: "networking",
    categoryLabel: "Networking & Racks",
    unitFormat: "24 × GbE PoE+ Ports + 4 × 10G SFP+ Uplinks",
    moqUnits: 1,
    seatTier: "Office Floors 15–80 Seats",
    availability: "Available",
    compatibility: "VLAN · 802.3at PoE+ · 1U Rackmount",
    image: "/images/rt-datacenter-racks.jpg",
    imageAlt: "Enterprise data center cabinets with structured network patch cabling",
    description:
      "Enterprise-grade rack switch delivering reliable PoE+ power for ceiling Wi-Fi access points, VoIP desk phones, and security cameras.",
    specs: [
      "Managed VLAN segmentation for guest, staff & server traffic",
      "Supports pairing with SIC 62090 office deployment scoping",
      "1U rack ears and UK kettle power lead included",
    ],
  },
  {
    id: "rt-net-wifi-ap",
    sku: "RT-NET-307",
    sicCode: "SIC 46510 / 62090",
    name: "Wi-Fi 6E Tri-Band Commercial Ceiling Access Point",
    category: "networking",
    categoryLabel: "Networking & Racks",
    unitFormat: "3-Pack or Single PoE+ Ceiling Units",
    moqUnits: 2,
    seatTier: "Multi-Room & Glass Offices",
    availability: "Available",
    compatibility: "802.11ax 6GHz · Mesh & Roaming Ready",
    image: "/images/rt-datacenter-racks.jpg",
    imageAlt: "Structured commercial network hardware racks with indicator LEDs",
    description:
      "High-density ceiling-mount wireless access points engineered for zero-drop roaming across multi-room commercial floors.",
    specs: [
      "Clean low-profile white ceiling & wall mounting kit",
      "Central controller or cloud-managed SSID profiles",
      "Direct compatibility check with your existing switches",
    ],
  },
  {
    id: "rt-net-ups-rack",
    sku: "RT-NET-314",
    sicCode: "SIC 46510",
    name: "Dual-WAN Business Firewall + 1500VA Rack UPS Kit",
    category: "networking",
    categoryLabel: "Networking & Racks",
    unitFormat: "Gateway Appliance + Pure-Sine-Wave Battery Backup",
    moqUnits: 1,
    seatTier: "Office Continuity Core",
    availability: "To Order",
    compatibility: "Fibre WAN + 4G/5G Failover Ready",
    image: "/images/rt-consult-boardroom.jpg",
    imageAlt: "Corporate IT consultancy specialists working inside modern London meeting room",
    description:
      "Protect core office internet connectivity and server closets from ISP outages or mains voltage dips with combined gateway & UPS hardware.",
    specs: [
      "Automatic secondary WAN failover configuration readiness",
      "Visual LCD load & runtime telemetry on UPS front bezel",
      "Can be quoted alongside SIC 62020 architecture review",
    ],
  },
  {
    id: "rt-lic-cloud-suite",
    sku: "RT-LIC-401",
    sicCode: "SIC 46510",
    name: "Cloud Productivity, Mail & Identity Seat Bundle",
    category: "licensing",
    categoryLabel: "Business Licensing",
    unitFormat: "Annual Commercial B2B Seat Allocation",
    moqUnits: 5,
    seatTier: "5–100+ User Seats",
    availability: "Rollout Kit",
    compatibility: "Windows · macOS · Mobile MDM",
    image: "/images/rt-saas-analytics.jpg",
    imageAlt: "MacBook Pro displaying commercial SaaS licensing metrics and analytics dashboard",
    description:
      "Consolidated B2B software licensing aligning email, cloud storage, office suites, and central user identity under one clean commercial invoice.",
    specs: [
      "Eliminates duplicate individual SaaS card renewals",
      "Matched precisely to your headcount & contractor turnover",
      "Pairs seamlessly with workstation hardware procurement",
    ],
  },
  {
    id: "rt-lic-endpoint-sec",
    sku: "RT-LIC-406",
    sicCode: "SIC 46510 / 62090",
    name: "Managed Endpoint Protection & Backup Seat Pack",
    category: "licensing",
    categoryLabel: "Business Licensing",
    unitFormat: "Per-Endpoint Commercial Annual License",
    moqUnits: 5,
    seatTier: "Workstations & Servers",
    availability: "Available",
    compatibility: "Central Cloud Policy Console",
    image: "/images/rt-software-eng.jpg",
    imageAlt: "Software engineers reviewing application architecture across desktop displays",
    description:
      "Commercial anti-malware, ransomware rollback, and automated cloud backup licensing aligned with your fleet hardware orders.",
    specs: [
      "Low CPU overhead for developer and analytics laptops",
      "Can be staged before hardware ships to your staff",
      "Includes renewal date alignment documentation",
    ],
  },
]
