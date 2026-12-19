export interface ConsultancyModule {
  id: string
  code: string
  sic: string
  title: string
  summary: string
  image: string
  imageAlt: string
  deliverables: string[]
  outcomes: string[]
}

export interface EngagementModel {
  id: string
  badge: string
  title: string
  summary: string
  bestFor: string
  structure: string[]
  featured?: boolean
}

export interface HardwareLine {
  id: string
  category: "workstations" | "peripherals" | "networking" | "licensing"
  sic: string
  badge: string
  title: string
  summary: string
  image: string
  imageAlt: string
  unitExamples: string[]
  procurementNote: string
}

export interface ProcurementFaq {
  id: string
  question: string
  answer: string
}

export const consultancyModules: ConsultancyModule[] = [
  {
    id: "architecture-advisory",
    code: "MOD-01",
    sic: "SIC 62020",
    title: "IT Architecture & Systems Advisory",
    summary:
      "Objective technical assessments of your current software, cloud infrastructure, and internal workflows so decisions are grounded in operational clarity rather than vendor hype.",
    image: "/images/rt-advisory-desk.jpg",
    imageAlt: "Minimalist IT advisory workstation with MacBook Pro and technical planning notebook",
    deliverables: [
      "Current infrastructure & toolset audit",
      "Software licensing & overlap review",
      "Clear target architecture blueprint",
    ],
    outcomes: [
      "Eliminate redundant SaaS subscriptions",
      "Practical roadmap aligned to headcount",
      "Vendor-neutral hardware & software specs",
    ],
  },
  {
    id: "software-integration",
    code: "MOD-02",
    sic: "SIC 62020",
    title: "Business Software & Workflow Integration",
    summary:
      "Connecting commercial databases, cloud productivity platforms, and internal web tools to remove manual data re-entry across finance, sales, and operations.",
    image: "/images/rt-software-eng.jpg",
    imageAlt: "Software engineers collaborating on code across desktop monitors",
    deliverables: [
      "API & workflow integration scoping",
      "Custom internal tooling & portal architecture",
      "Structured testing & staged rollout plan",
    ],
    outcomes: [
      "Fewer manual spreadsheet handoffs",
      "Consistent operational reporting",
      "Maintainable, documented codebases",
    ],
  },
  {
    id: "managed-operations",
    code: "MOD-03",
    sic: "SIC 62090",
    title: "IT Service Operations & Endpoint Readiness",
    summary:
      "Dependable technical coordination covering workstation setup, user identity hygiene, software deployment, and ongoing commercial IT support.",
    image: "/images/rt-consult-boardroom.jpg",
    imageAlt: "Technical advisory specialists collaborating in a modern boardroom",
    deliverables: [
      "New-starter device & account provisioning",
      "OS & security policy baseline setup",
      "Ongoing technical support coordination",
    ],
    outcomes: [
      "Faster onboarding for new staff",
      "Reduced day-to-day IT friction",
      "Clear asset & access records",
    ],
  },
  {
    id: "infrastructure-planning",
    code: "MOD-04",
    sic: "SIC 62090",
    title: "Office Network & Continuity Planning",
    summary:
      "Designing resilient office Wi-Fi, structured switching, backup storage, and continuity plans tailored for modern hybrid and London commercial offices.",
    image: "/images/rt-datacenter-racks.jpg",
    imageAlt: "Enterprise data center server racks with structured fiber cabling",
    deliverables: [
      "Office connectivity & rack topology",
      "Backup & disaster recovery checklist",
      "Hardware bill of materials (BOM)",
    ],
    outcomes: [
      "Predictable office network uptime",
      "Protected commercial business data",
      "Seamless hardware procurement handoff",
    ],
  },
]

export const engagementModels: EngagementModel[] = [
  {
    id: "advisory-audit",
    badge: "Diagnostic",
    title: "Technical Audit & Roadmap",
    summary:
      "Focused short-term consultancy reviewing your stack, security hygiene, and upcoming hardware or software decisions.",
    bestFor: "SMEs planning upgrades or consolidating tools",
    structure: [
      "Written findings & risk summary",
      "Prioritised 90-day technical roadmap",
      "Itemised hardware/software recommendations",
    ],
  },
  {
    id: "project-delivery",
    badge: "Most Common",
    title: "End-to-End Scope Delivery",
    summary:
      "Fixed-scope software integration, office IT setup, or combined consultancy + multi-seat hardware rollout.",
    bestFor: "New office setups, migrations & software builds",
    structure: [
      "Agreed milestone & deliverable schedule",
      "Unified software + hardware coordination",
      "Complete handover documentation & training",
    ],
    featured: true,
  },
  {
    id: "service-continuity",
    badge: "Ongoing",
    title: "IT Service & Supply Retainer",
    summary:
      "Continuous technical advisory alongside streamlined computer, peripheral, and license replenishment as your team grows.",
    bestFor: "Growing UK teams needing one IT partner",
    structure: [
      "Priority consultation & IT operations",
      "Standardised new-starter hardware kits",
      "Consistent UK commercial account support",
    ],
  },
]

export const hardwareLines: HardwareLine[] = [
  {
    id: "workstations",
    category: "workstations",
    sic: "SIC 46510 / 47410",
    badge: "Commercial Compute",
    title: "Business Laptops & Desktop Workstations",
    summary:
      "Commercial-grade ultrabooks, developer workstations, and compact office desktops specified around your team roles and software workloads.",
    image: "/images/rt-hardware-dell.jpg",
    imageAlt: "Commercial business laptop docked to external display in sunlit office",
    unitExamples: [
      "14\" & 16\" Business Ultrabooks",
      "High-RAM Engineering & Dev Laptops",
      "Compact SFF Office Desktops",
      "Pre-Matched Power & Carry Kits",
    ],
    procurementNote:
      "Quoted for single specialist units (47410) or multi-seat wholesale rollouts (46510).",
  },
  {
    id: "peripherals",
    category: "peripherals",
    sic: "SIC 46510 / 47410",
    badge: "Desk & Display Kits",
    title: "Monitors, Docking Stations & Peripherals",
    summary:
      "Single-cable USB-C and Thunderbolt monitors, universal docks, wireless keyboards, mice, and conferencing peripherals built for daily office comfort.",
    image: "/images/rt-dual-monitors.jpg",
    imageAlt: "Architectural modern office desks with dual white monitors on articulated arms",
    unitExamples: [
      "27\" QHD & 34\" Ultrawide Displays",
      "USB-C / Thunderbolt Docking Stations",
      "Wireless Keyboards, Mice & Headsets",
      "Webcams & Meeting Room Audio",
    ],
    procurementNote:
      "Verified port and power-delivery compatibility across all bundled laptops.",
  },
  {
    id: "networking",
    category: "networking",
    sic: "SIC 46510",
    badge: "Office Infrastructure",
    title: "Networking, Switches & Rack Hardware",
    summary:
      "Managed Gigabit/10GbE switches, enterprise Wi-Fi access points, commercial firewalls, and UPS backup units for reliable office connectivity.",
    image: "/images/rt-datacenter-racks.jpg",
    imageAlt: "Enterprise network racks and structured fiber optic cabling",
    unitExamples: [
      "Managed PoE+ Network Switches",
      "Commercial Wi-Fi Access Points",
      "Business Routers & Firewalls",
      "UPS Battery & NAS Backup Units",
    ],
    procurementNote:
      "Can be paired with SIC 62090 technical configuration and office deployment.",
  },
  {
    id: "licensing",
    category: "licensing",
    sic: "SIC 46510 / 47410",
    badge: "Commercial Software",
    title: "Business Software & Seat Licensing",
    summary:
      "Genuine commercial software provisioning covering business operating systems, productivity suites, security tools, and specialist utilities.",
    image: "/images/rt-saas-analytics.jpg",
    imageAlt: "MacBook Pro displaying commercial SaaS licensing and analytics dashboard",
    unitExamples: [
      "Commercial OS Pro Upgrades",
      "Cloud Productivity & Email Suites",
      "Endpoint Security & Backup Licenses",
      "Consolidated Multi-Seat Renewals",
    ],
    procurementNote:
      "Aligned cleanly with hardware orders so every seat arrives ready to work.",
  },
]

export const procurementFaqs: ProcurementFaq[] = [
  {
    id: "proc-1",
    question: "Can we order hardware and software licenses together on one quote?",
    answer:
      "Yes. Under SIC 46510 and 47410, we prepare consolidated commercial quotations combining laptops, monitors, docks, peripherals, and software licensing.",
  },
  {
    id: "proc-2",
    question: "Do you supply both single specialist units and bulk team rollouts?",
    answer:
      "Yes — whether your business needs a single developer workstation or a standardised 25-seat office kit, we quote transparently to match your quantity.",
  },
  {
    id: "proc-3",
    question: "How do you ensure docks, monitors, and laptops are compatible?",
    answer:
      "Every multi-item hardware enquiry is checked against display resolution, USB-C/Thunderbolt wattage, and port requirements before we issue final pricing.",
  },
  {
    id: "proc-4",
    question: "Can RT Tech also configure or advise on setting up the supplied hardware?",
    answer:
      "Yes — our IT consultancy and service capabilities (SIC 62020 & 62090) mean we can scope deployment, cloud onboarding, and setup alongside the hardware supply.",
  },
]
