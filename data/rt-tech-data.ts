export interface TrackConsoleItem {
  id: "consultancy" | "supplies"
  tabLabel: string
  sicTag: string
  headline: string
  summary: string
  image: string
  imageAlt: string
  specs: { label: string; value: string }[]
  ctaLabel: string
  ctaHref: string
}

export interface BentoSolution {
  id: string
  sic: string
  eyebrow: string
  title: string
  description: string
  deliverables: string[]
  image?: string
  imageAlt?: string
  span: "wide" | "medium" | "third"
}

export interface PipelineStage {
  step: string
  title: string
  sic: string
  summary: string
  inputs: string[]
  outputs: string[]
}

export interface TechDomainGroup {
  id: string
  label: string
  sic: string
  summary: string
  capabilities: string[]
}

export interface EngagementScenario {
  id: string
  tag: string
  sic: string
  title: string
  summary: string
  image: string
  imageAlt: string
  scopeBullets: string[]
}

export interface GovernancePoint {
  code: string
  title: string
  description: string
}

export const heroConsoleTracks: TrackConsoleItem[] = [
  {
    id: "consultancy",
    tabLabel: "IT & Software Consultancy",
    sicTag: "SIC 62020 · 62090",
    headline: "Systems Architecture, Software Advisory & IT Operations",
    summary:
      "Vendor-neutral technical consultancy, software workflow integration, and structured IT service delivery tailored for UK commercial teams.",
    image: "/images/rt-software-eng.jpg",
    imageAlt: "Software engineers reviewing modern application code across monitors",
    specs: [
      { label: "Classification", value: "62020 · IT Consultancy" },
      { label: "Operations", value: "62090 · IT Service Activities" },
      { label: "Engagement", value: "Project & Advisory Scope" },
      { label: "Base", value: "London · WC1N 3AX" },
    ],
    ctaLabel: "Explore IT & Software",
    ctaHref: "/services",
  },
  {
    id: "supplies",
    tabLabel: "Hardware & Software Supply",
    sicTag: "SIC 46510 · 47410",
    headline: "Commercial Computers, Peripherals & Software Procurement",
    summary:
      "B2B wholesale and specialist commercial supply of business workstations, displays, networking gear, peripherals, and software licensing.",
    image: "/images/rt-hardware-dell.jpg",
    imageAlt: "Commercial business laptop docked to ultra-thin office display and wireless peripherals",
    specs: [
      { label: "Wholesale", value: "46510 · Computers & Software" },
      { label: "Specialist", value: "47410 · Units & Peripherals" },
      { label: "Fulfilment", value: "Single & Multi-Seat Rollout" },
      { label: "Origin", value: "UK B2B Commercial Supply" },
    ],
    ctaLabel: "Explore Hardware Products",
    ctaHref: "/products",
  },
]

export const bentoSolutions: BentoSolution[] = [
  {
    id: "it-consultancy",
    sic: "62020",
    eyebrow: "Technical Advisory",
    title: "IT Consultancy & Digital Architecture",
    description:
      "Practical systems audits, software stack selection, and infrastructure planning that align technology investment with measurable business outcomes.",
    deliverables: [
      "Infrastructure & stack assessments",
      "Software workflow & integration design",
      "Clear technical roadmaps & procurement specs",
    ],
    image: "/images/rt-architecture-plan.jpg",
    imageAlt: "Technical consultant sketching software architecture and system workflow plans",
    span: "wide",
  },
  {
    id: "computer-supply",
    sic: "46510 / 47410",
    eyebrow: "Commercial Hardware",
    title: "Workstations, Laptops & Peripherals",
    description:
      "Consistent commercial sourcing of business computers, monitors, docking stations, and office peripherals for growing teams.",
    deliverables: [
      "Business laptops & desktop workstations",
      "Commercial displays, docks & accessories",
      "Standardised multi-seat hardware kits",
    ],
    image: "/images/rt-workstation-studio.jpg",
    imageAlt: "Minimalist commercial laptop workstation with wireless keyboard, mouse, and headphones",
    span: "medium",
  },
  {
    id: "managed-it",
    sic: "62090",
    eyebrow: "Ongoing Operations",
    title: "IT Service Activities & Deployment Support",
    description:
      "Structured configuration, software rollout coordination, and practical technical support keeping commercial systems dependable.",
    deliverables: [
      "System setup & workstation readiness",
      "Ongoing IT service coordination",
      "Clear technical escalation documentation",
    ],
    span: "third",
  },
  {
    id: "software-licensing",
    sic: "46510",
    eyebrow: "Commercial Software",
    title: "Software Supply & Business Licensing",
    description:
      "Streamlined sourcing of commercial operating systems, productivity suites, and specialist business software packages.",
    deliverables: [
      "B2B commercial software provisioning",
      "Aligned seat counts & renewal tracking",
      "Unified hardware + software quoting",
    ],
    span: "third",
  },
  {
    id: "network-infra",
    sic: "46510 / 62090",
    eyebrow: "Core Infrastructure",
    title: "Networking & Office Connectivity Hardware",
    description:
      "Commercial routers, switches, structured networking hardware, and server-room essentials sourced for reliable office uptime.",
    deliverables: [
      "Enterprise switches, routers & access points",
      "Office rack & backup hardware supply",
      "Pre-specified configuration readiness",
    ],
    image: "/images/rt-datacenter-racks.jpg",
    imageAlt: "Enterprise data center server racks with structured fiber cabling",
    span: "third",
  },
]

export const pipelineStages: Record<
  "consultancy" | "supplies",
  PipelineStage[]
> = {
  consultancy: [
    {
      step: "01",
      title: "Discovery & Technical Audit",
      sic: "SIC 62020",
      summary:
        "We review your current systems, software licensing, pain points, and team workflows in a structured diagnostic session.",
      inputs: ["Current toolset inventory", "Operational bottlenecks", "Headcount & growth plans"],
      outputs: ["System gap overview", "Risk & compatibility notes", "Initial scope boundaries"],
    },
    {
      step: "02",
      title: "Architecture & Procurement Blueprint",
      sic: "SIC 62020",
      summary:
        "Receive a clear engineering & procurement blueprint detailing recommended software architecture, hardware specs, and timeline.",
      inputs: ["Budget parameters", "Security & compliance needs", "Office / remote mix"],
      outputs: ["Written architecture plan", "Itemised software & hardware BOM", "Milestone schedule"],
    },
    {
      step: "03",
      title: "Deployment & System Integration",
      sic: "SIC 62090",
      summary:
        "Coordinated rollout of business software, cloud tooling, and endpoint configurations with thorough pre-handover testing.",
      inputs: ["Approved scope sign-off", "User & seat roster", "Cutover window"],
      outputs: ["Configured live environments", "Validated workflow integrations", "Tested user access"],
    },
    {
      step: "04",
      title: "Handover & Ongoing IT Support",
      sic: "SIC 62090",
      summary:
        "Clean operational documentation and responsive IT service continuity so your team stays productive post-launch.",
      inputs: ["Production environment", "Team onboarding feedback", "Support cadence"],
      outputs: ["As-built documentation", "Admin runbooks", "Scheduled IT service support"],
    },
  ],
  supplies: [
    {
      step: "01",
      title: "Requirement & Seat Specification",
      sic: "SIC 46510",
      summary:
        "Share your team seat counts, workstation performance tiers, display preferences, or software license requirements.",
      inputs: ["Role-based hardware needs", "Target delivery postcode", "Software seat counts"],
      outputs: ["Verified compatibility check", "Standardised kit shortlist", "Lead-time plan"],
    },
    {
      step: "02",
      title: "Itemised B2B Quotation",
      sic: "SIC 46510 / 47410",
      summary:
        "Receive transparent commercial pricing broken down cleanly by computer units, peripherals, and software licensing.",
      inputs: ["Approved kit quantities", "Billing entity details", "Preferred delivery window"],
      outputs: ["Itemised commercial quote", "Warranty & licensing summary", "Consolidated invoice spec"],
    },
    {
      step: "03",
      title: "Commercial Sourcing & Readiness",
      sic: "SIC 46510",
      summary:
        "Hardware units, docks, monitors, and commercial software keys are sourced through trade channels and checked prior to dispatch.",
      inputs: ["Confirmed PO / approval", "Asset tagging notes", "Pre-load software specs"],
      outputs: ["Batch-checked hardware", "Matched peripherals & cables", "License allocation log"],
    },
    {
      step: "04",
      title: "UK Delivery & Scale Replenishment",
      sic: "SIC 47410 / 62090",
      summary:
        "Coordinated delivery to your UK office with consistent follow-on supply whenever new starters or upgrades arrive.",
      inputs: ["Receiving bay / office contact", "New starter forecasts", "Upgrade cycle"],
      outputs: ["Signed delivery handover", "Standardised reorder spec", "Unified IT support path"],
    },
  ],
}

export const techDomainGroups: TechDomainGroup[] = [
  {
    id: "software-cloud",
    label: "Software & Cloud Advisory",
    sic: "SIC 62020",
    summary:
      "Helping UK SMEs and commercial teams select, integrate, and streamline business software without vendor lock-in.",
    capabilities: [
      "SaaS Stack Rationalisation",
      "Cloud Workspace Migration",
      "API & Workflow Integration",
      "Custom Tooling Scoping",
      "Data & Backup Architecture",
      "Vendor Selection Audits",
    ],
  },
  {
    id: "it-operations",
    label: "IT Service Operations",
    sic: "SIC 62090",
    summary:
      "Structured day-to-day technical services, endpoint onboarding, and dependable system administration for commercial offices.",
    capabilities: [
      "Workstation Provisioning",
      "User Access & Identity Hygiene",
      "Software Patch Coordination",
      "Office Network Diagnostics",
      "Technical Troubleshooting",
      "IT Asset Documentation",
    ],
  },
  {
    id: "endpoints-peripherals",
    label: "Computers & Peripherals",
    sic: "SIC 46510 / 47410",
    summary:
      "Wholesale and specialist commercial supply of laptops, desktops, displays, docks, and ergonomic office kits.",
    capabilities: [
      "Commercial Laptops & Ultrabooks",
      "Engineering & Office Desktops",
      "24–34\" IPS & USB-C Displays",
      "Thunderbolt / USB-C Docks",
      "Keyboards, Mice & Headsets",
      "Multi-Seat New-Starter Kits",
    ],
  },
  {
    id: "licensing-infra",
    label: "Licensing & Networking",
    sic: "SIC 46510",
    summary:
      "Commercial operating systems, productivity licensing, and core office switching, routing, and Wi-Fi hardware.",
    capabilities: [
      "Business OS & Productivity Suites",
      "Commercial Security Licensing",
      "Managed Switches & Firewalls",
      "Enterprise Wi-Fi Access Points",
      "Structured Rack Accessories",
      "UPS & Backup Storage Units",
    ],
  },
]

export const engagementScenarios: EngagementScenario[] = [
  {
    id: "workstation-rollout",
    tag: "Hardware + Licensing",
    sic: "46510 · 47410",
    title: "Multi-Seat Office Workstation & Peripheral Rollout",
    summary:
      "Standardised laptops, USB-C monitors, docks, and business software licenses quoted and delivered together for growing UK teams.",
    image: "/images/rt-dual-monitors.jpg",
    imageAlt: "Modern multi-seat dual-display office workstation with ergonomic chairs",
    scopeBullets: [
      "Matched laptop + dock + display bundles",
      "Aligned commercial software seat provisioning",
      "Repeatable kit spec for future new hires",
    ],
  },
  {
    id: "software-modernisation",
    tag: "Consultancy Scope",
    sic: "62020 · 62090",
    title: "Business Software Audit & Workflow Integration",
    summary:
      "Reviewing fragmented spreadsheets and disconnected tools to design a cohesive, maintainable software architecture for daily operations.",
    image: "/images/rt-saas-analytics.jpg",
    imageAlt: "Business laptop running commercial SaaS metrics and analytics software",
    scopeBullets: [
      "Stack audit & licensing cost clarity",
      "Structured integration & migration roadmap",
      "Team onboarding & operational documentation",
    ],
  },
  {
    id: "network-infra-upgrade",
    tag: "Infrastructure Supply",
    sic: "46510 · 62090",
    title: "Commercial Office Network & Server Room Refresh",
    summary:
      "Sourcing enterprise-grade switches, wireless access points, and rack storage paired with practical technical deployment planning.",
    image: "/images/rt-datacenter-racks.jpg",
    imageAlt: "Enterprise data center server racks with structured fiber cabling",
    scopeBullets: [
      "Switches, routers & business Wi-Fi hardware",
      "Pre-specified connectivity & redundancy plan",
      "Single partner across hardware & IT advisory",
    ],
  },
]

export const governancePoints: GovernancePoint[] = [
  {
    code: "CO. 17419229",
    title: "UK Registered Limited Company",
    description:
      "RT TECH SERVICES AND SUPPLIES LTD is incorporated in England & Wales with transparent Companies House records.",
  },
  {
    code: "DUAL-CAPABLE",
    title: "Advisory + Supply Under One Roof",
    description:
      "Combine software/IT consultancy with hardware and peripheral procurement without splitting across disconnected vendors.",
  },
  {
    code: "SPEC-DRIVEN",
    title: "Quote-First Technical Clarity",
    description:
      "Every consultancy engagement and hardware batch starts with a clear written scope and itemised pricing.",
  },
  {
    code: "LONDON WC1N",
    title: "Central London Commercial Base",
    description:
      "Registered at 27 Old Gloucester Street, London, supporting commercial clients across Greater London and the UK.",
  },
]
