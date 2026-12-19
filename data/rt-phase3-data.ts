export interface StackArea {
  code: string
  title: string
  items: string[]
}

export const stackCoverageAreas: StackArea[] = [
  {
    code: "CLOUD & ID",
    title: "Cloud & Identity Foundations",
    items: [
      "Cloud email & workspace setup",
      "Role-based access & MFA hygiene",
      "Structured backup planning",
      "SaaS tool rationalisation",
    ],
  },
  {
    code: "SOFTWARE",
    title: "Software & Workflow Delivery",
    items: [
      "Business web & internal portals",
      "API & workflow integrations",
      "Technical architecture audits",
      "Deployment & handover docs",
    ],
  },
  {
    code: "COMPUTE",
    title: "Commercial Compute & Kits",
    items: [
      "Business laptops & desktops",
      "QHD / 4K external monitors",
      "USB-C & Thunderbolt docks",
      "Standardised new-starter packs",
    ],
  },
  {
    code: "NETWORK",
    title: "Office Network & Licensing",
    items: [
      "Managed switches & PoE gear",
      "Business Wi-Fi access points",
      "OS & productivity licensing",
      "UPS & office rack hardware",
    ],
  },
]

export const consultationTrackOptions = [
  { label: "IT Consultancy (62020)", value: "consultancy" },
  { label: "IT Operations (62090)", value: "operations" },
  { label: "Hardware Supply (46510)", value: "supplies" },
  { label: "Combined Scope", value: "combined" },
]

export const consultationScaleItems = [
  { label: "Select team or project scale", value: null },
  { label: "1–10 Seats / Small Team", value: "1-10" },
  { label: "11–50 Seats / Growing SME", value: "11-50" },
  { label: "51+ Seats / Enterprise Rollout", value: "51-plus" },
  { label: "Focused Advisory / Audit Project", value: "advisory" },
]

export const consultationScopeTags = [
  { id: "architecture", label: "IT & Systems Architecture" },
  { id: "software", label: "Software & Workflow Integration" },
  { id: "workstations", label: "Business Laptops & Desktops" },
  { id: "peripherals", label: "Monitors, Docks & Peripherals" },
  { id: "networking", label: "Office Networking & Switches" },
  { id: "licensing", label: "Commercial Software Licensing" },
]
