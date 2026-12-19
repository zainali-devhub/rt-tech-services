import { techCatalogProducts } from "@/data/products-data"
import {
  consultancyModules,
  engagementModels,
} from "@/data/rt-phase2-data"
import { stackCoverageAreas } from "@/data/rt-phase3-data"
import {
  bentoSolutions,
  engagementScenarios,
  governancePoints,
  heroConsoleTracks,
  pipelineStages,
  techDomainGroups,
} from "@/data/rt-tech-data"
import type {
  CmsPageConfig,
  CmsProductRecord,
  CmsSectionRecord,
  CmsSiteSettings,
} from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

export const defaultCmsSettings: CmsSiteSettings = {
  name: siteConfig.name,
  shortName: siteConfig.shortName,
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  companyNumber: siteConfig.companyNumber,
  sicCode: siteConfig.primarySic,
  sicDescription:
    "Information technology consultancy, IT services & tech equipment wholesale",
  address: { ...siteConfig.address },
  contact: {
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    hours: siteConfig.contact.hours,
  },
  branding: {
    logoLightUrl: "/images/logo-light.png",
    logoDarkUrl: "/images/logo-dark.png",
    headerCtaLabel: "Book Consultation",
    headerCtaHref: "/consultation",
    footerStatement: siteConfig.description,
    footerCtaLabel: "Start IT or Hardware Scope Brief",
    footerCtaHref: "/consultation",
    copyrightNote: "Registered in England & Wales.",
  },
  socials: [],
  footerLinksTitle: "SIC Specialties",
  footerLinks: [
    {
      id: "fl-rt-1",
      label: "Laptops & Workstations",
      href: "/products?category=workstations",
      visible: true,
    },
    {
      id: "fl-rt-2",
      label: "Monitors & Docking Stations",
      href: "/products?category=peripherals",
      visible: true,
    },
    {
      id: "fl-rt-3",
      label: "Networking & Racks",
      href: "/products?category=networking",
      visible: true,
    },
    {
      id: "fl-rt-4",
      label: "Business Licensing",
      href: "/products?category=licensing",
      visible: true,
    },
  ],
}

export const defaultCmsPages: CmsPageConfig[] = [
  {
    slug: "/",
    navLabel: "Home",
    metaTitle: `${siteConfig.name} | IT Consultancy, Software & Hardware Supply`,
    metaDescription: siteConfig.description,
    visible: true,
    sortOrder: 0,
  },
  {
    slug: "/products",
    navLabel: "Products",
    metaTitle: "Products",
    metaDescription: `Browse commercial business laptops, workstations, monitors, docking stations, networking hardware, and business software licensing at ${siteConfig.name}.`,
    visible: true,
    sortOrder: 1,
  },
  {
    slug: "/services",
    navLabel: "IT & Software",
    metaTitle: "IT & Software",
    metaDescription: `Information technology consultancy, software workflow integration, and ongoing IT service activities from ${siteConfig.name} in London.`,
    visible: true,
    sortOrder: 2,
  },
  {
    slug: "/company",
    navLabel: "Company & Stack",
    metaTitle: "Company & Stack",
    metaDescription: `Official UK incorporation details, four SIC classifications, and technology capabilities of ${siteConfig.name} in London.`,
    visible: true,
    sortOrder: 3,
  },
  {
    slug: "/consultation",
    navLabel: "Book Consultation",
    metaTitle: "Book Consultation",
    metaDescription: `Configure an IT consultancy, software integration, or commercial hardware procurement scope brief with ${siteConfig.name}.`,
    visible: true,
    sortOrder: 4,
  },
]

export const defaultCmsSections: CmsSectionRecord[] = [
  {
    id: "home.hero",
    pageSlug: "/",
    title: "Executive Workstation Hero & Consultation Card",
    description: "Main dark blueprint hero photo, headline, CTAs & consultation launcher.",
    sortOrder: 0,
    visible: true,
    data: {
      badgeLocation: `LONDON · ${siteConfig.address.postcode}`,
      badgeCompany: `CO. NO. ${siteConfig.companyNumber}`,
      headline: "IT Consultancy, Software Services & Tech Supply",
      headlineHighlight: "for UK Business.",
      description: `${siteConfig.name} pairs practical software and IT consultancy with commercial computer, peripheral, and licensing supply from Central London across the UK.`,
      primaryCtaLabel: "Explore IT & Software",
      primaryCtaHref: "/services",
      secondaryCtaLabel: "Explore Hardware Products",
      secondaryCtaHref: "/products",
      heroImage: "/images/rt-hero-executive.jpg",
      heroImageAlt:
        "Executive dark walnut office workstation with silver commercial laptop",
      launcherTag: "CONSULTATION LAUNCHER",
      launcherTitle: "Start Your Tech Consultation",
      launcherDescription:
        "Choose your IT or hardware requirement to pre-fill your scope brief.",
    },
  },
  {
    id: "home.sicBand",
    pageSlug: "/",
    title: "4-SIC Classifications Capability Band",
    description: "4-column SIC matrix right below hero.",
    sortOrder: 1,
    visible: true,
    data: {
      items: siteConfig.sicCodes.map((s) => ({ ...s })),
    },
  },
  {
    id: "home.dualPillar",
    pageSlug: "/",
    title: "Dual Pillar Practice Showcase",
    description: "Split consultancy track + hardware/licensing track showcase.",
    sortOrder: 2,
    visible: true,
    data: {
      tracks: heroConsoleTracks.map((t) => ({ ...t })),
      pillar1Image: "/images/rt-dev-workstation.jpg",
      pillar1ImageAlt:
        "Clean software engineering workstation with laptop and external monitor",
      pillar1Badge: "TRACK 01 · SIC 62020 & 62090",
      pillar1Title:
        "Vendor-Neutral IT Consultancy & Software Engineering Support.",
      pillar1Summary:
        "Whether rationalising fragmented cloud subscriptions, scoping new internal tools, or setting up dependable office IT operations, we translate business requirements into clear technical architecture.",
      pillar1Points: [
        "Technical stack & system audits",
        "Software workflow integration",
        "Cloud workspace & backup design",
        "Ongoing IT service coordination",
      ],
      pillar2Image: "/images/rt-dual-monitors.jpg",
      pillar2ImageAlt:
        "Architectural modern office workstation with dual displays and ergonomic chairs",
      pillar2Badge: "TRACK 02 · SIC 46510 & 47410",
      pillar2Title:
        "Commercial Computers, Peripherals & Business Licensing Supply.",
      pillar2Summary:
        "From single executive setups to standardised multi-seat team rollouts, we source compatible laptops, displays, docking stations, networking units, and software licenses in one consolidated quote.",
      pillar2Points: [
        "Commercial laptops & desktops",
        "External monitors & USB-C docks",
        "Switches, routers & office Wi-Fi",
        "Business OS & productivity licenses",
      ],
    },
  },
  {
    id: "home.lifecycle",
    pageSlug: "/",
    title: "Engineering & Procurement Lifecycle",
    description: "Toggleable 4-phase delivery flow for consultancy & hardware.",
    sortOrder: 3,
    visible: true,
    data: {
      eyebrow: "Engineering & Procurement Lifecycle",
      headline: "Clear Execution From Initial Brief to Production Handover.",
      description:
        "Toggle between our IT consultancy delivery cycle and our B2B hardware & software procurement workflow.",
      consultancyStages: pipelineStages.consultancy.map((s) => ({ ...s })),
      supplyStages: pipelineStages.supplies.map((s) => ({ ...s })),
    },
  },
  {
    id: "home.bento",
    pageSlug: "/",
    title: "Bento Technical Solutions Grid",
    description: "Asymmetric 5-card bento matrix of core RT Tech deliverables.",
    sortOrder: 4,
    visible: true,
    data: {
      eyebrow: "Unified Capabilities · Advisory & Supply",
      headline:
        "End-to-End Technology Services & Commercial Hardware Delivery.",
      ctaLabel: "All Services & Scopes",
      ctaHref: "/services",
      items: bentoSolutions.map((b) => ({ ...b })),
    },
  },
  {
    id: "home.capabilities",
    pageSlug: "/",
    title: "Technical Domains Tabs Matrix",
    description: "4-tab capabilities switcher across software, ops, compute & network.",
    sortOrder: 5,
    visible: true,
    data: {
      eyebrow: "Technical Domains & Stock Scope",
      headline:
        "Practical Coverage Across Software, Cloud, Endpoints & Networks.",
      ctaLabel: "Browse Hardware Products",
      ctaHref: "/products",
      groups: techDomainGroups.map((g) => ({ ...g })),
    },
  },
  {
    id: "home.scenarios",
    pageSlug: "/",
    title: "UK Commercial Engagement Scenarios",
    description: "3 image-backed real-world hardware & software rollout cards.",
    sortOrder: 6,
    visible: true,
    data: {
      eyebrow: "Typical UK Commercial Engagements",
      headline: "How Businesses Combine Our IT Services & Tech Supply.",
      description:
        "Representative commercial scenarios illustrating how advisory consultancy and hardware/software procurement work in practice.",
      ctaLabel: "Explore Service Scopes",
      items: engagementScenarios.map((s) => ({ ...s })),
    },
  },
  {
    id: "home.governance",
    pageSlug: "/",
    title: "London Office & Governance Dossier",
    description: "Registered London office box paired with 4 corporate governance points.",
    sortOrder: 7,
    visible: true,
    data: {
      badge: "LONDON OFFICE",
      headline: "Registered in Central London for UK Commercial Clients.",
      description: `${siteConfig.name} operates with transparent England & Wales incorporation across software consultancy and commercial tech distribution.`,
      ctaLabel: "Company Profile & SIC Specs",
      points: governancePoints.map((p) => ({ ...p })),
    },
  },
  {
    id: "home.strip",
    pageSlug: "/",
    title: "Bottom Scope Builder Strip",
    description: "Interactive track toggle + quick brief input at bottom of homepage.",
    sortOrder: 8,
    visible: true,
    data: {
      badge: "SCOPE BUILDER",
      headline: "Start an IT Project or Hardware Supply Brief.",
      description:
        "Pick a track and enter a quick summary — we'll pre-populate your full consultation scope form.",
    },
  },
  {
    id: "products.header",
    pageSlug: "/products",
    title: "Products Page Header",
    description: "Top centered header on /products.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Products",
      eyebrow: "SIC 46510 & 47410 · TECH SUPPLY DIRECTORY",
      title:
        "Commercial Hardware, Displays, Networking & Software Licensing.",
      description:
        "Filter verified workstation specifications, enterprise connectivity units, and business software seats — then pre-fill our Scope Builder directly.",
    },
  },
  {
    id: "products.directory",
    pageSlug: "/products",
    title: "Tech Products Command Directory",
    description: "Command search, telemetry chips, grid/table & consultation queue.",
    sortOrder: 1,
    visible: true,
    data: {
      searchPlaceholder:
        "Search SKU, workstation spec, USB-C compatibility or licensing...",
    },
  },
  {
    id: "products.cta",
    pageSlug: "/products",
    title: "Products Bottom CTA Banner",
    description: "Dark bottom CTA on /products.",
    sortOrder: 2,
    visible: true,
    data: {
      badge: "CUSTOM IT PROCUREMENT",
      title: "Need Multi-Seat Fleet Pricing or Architecture Pairing?",
      description:
        "Combine laptops, monitors, network racks, and software licensing into one unified London quote.",
    },
  },
  {
    id: "services.header",
    pageSlug: "/services",
    title: "IT & Software Header",
    description: "Top header on /services.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "IT & Software",
      eyebrow: "SIC 62020 & 62090 PRACTICE",
      title: "IT Consultancy, Software Architecture & Technical Operations.",
      description:
        "Structured advisory, software workflow integration, and dependable IT service activities designed for commercial teams across London and the UK.",
    },
  },
  {
    id: "services.tracks",
    pageSlug: "/services",
    title: "Consultancy & Software Modules",
    description: "Sticky sidebar index with 4 detailed consultancy/engineering modules.",
    sortOrder: 1,
    visible: true,
    data: {
      indexEyebrow: "Practice Index",
      indexTitle: "Consultancy & Software Modules",
      indexDescription:
        "Jump directly to any technical discipline covered under SIC 62020 and 62090.",
      modules: consultancyModules.map((m) => ({ ...m })),
    },
  },
  {
    id: "services.models",
    pageSlug: "/services",
    title: "Commercial Engagement Models",
    description: "3-tier diagnostic, project delivery, and retainer comparison.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "Commercial Engagement Models",
      headline: "Flexible Advisory & Delivery Structures for UK Teams.",
      description:
        "Engage us for a focused diagnostic audit, a fixed-scope integration project, or ongoing IT support paired with hardware supply.",
      models: engagementModels.map((m) => ({ ...m })),
    },
  },
  {
    id: "services.cta",
    pageSlug: "/services",
    title: "Services Bottom CTA Banner",
    description: "Bottom CTA on /services.",
    sortOrder: 3,
    visible: true,
    data: {
      badge: "LONDON CONSULTATION DESK",
      title: "Need Clear Technical Direction or Software Support?",
      description:
        "Share your current stack, bottlenecks, or deployment goals — we'll outline a structured, jargon-free consultation scope.",
    },
  },
  {
    id: "company.header",
    pageSlug: "/company",
    title: "Company & Stack Header",
    description: "Top header on /company.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Company & Stack",
      eyebrow: `CO. NO. ${siteConfig.companyNumber} · LONDON`,
      title: "UK Corporate Accountability Across IT Advisory & Tech Supply.",
      description: `${siteConfig.name} is an England & Wales limited company based in London, combining IT consultancy and commercial computer & software distribution.`,
    },
  },
  {
    id: "company.registry",
    pageSlug: "/company",
    title: "Companies House & 4-SIC Matrix",
    description: "Official incorporation dossier, SIC rows, boardroom photo & governance cards.",
    sortOrder: 1,
    visible: true,
    data: {
      badge: "COMPANIES HOUSE RECORD",
      image: "/images/rt-consult-boardroom.jpg",
      imageAlt:
        "IT consultancy specialists collaborating in a modern London conference room",
      sicCodes: siteConfig.sicCodes.map((s) => ({ ...s })),
      points: governancePoints.map((p) => ({ ...p })),
    },
  },
  {
    id: "company.stack",
    pageSlug: "/company",
    title: "Technical Coverage Overview Grid",
    description: "4-column coverage cards across Cloud, Software, Compute & Network.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "Technical Coverage Overview",
      headline: "Practical Scope Across Cloud, Software, Endpoints & Networks.",
      description:
        "A clear summary of the core domains our consultancy and procurement tracks support for commercial organisations.",
      areas: stackCoverageAreas.map((a) => ({ ...a })),
    },
  },
  {
    id: "company.cta",
    pageSlug: "/company",
    title: "Company Bottom CTA Banner",
    description: "Bottom CTA on /company.",
    sortOrder: 3,
    visible: true,
    data: {
      badge: "LONDON CONSULTATION DESK",
      title: "Work With One Accountable London Tech Partner.",
      description:
        "Whether scoping software integration or planning a multi-seat workstation rollout, start your technical brief online.",
    },
  },
  {
    id: "consultation.header",
    pageSlug: "/consultation",
    title: "Book Consultation Header",
    description: "Top header on /consultation.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Book Consultation",
      eyebrow: "SCOPE & PROCUREMENT DESK",
      title: "Configure Your Technical Consultation or Supply Brief.",
      description:
        "Select your IT consultancy or hardware procurement track, add scale and scope details, and generate a structured brief for our London team.",
    },
  },
  {
    id: "consultation.builder",
    pageSlug: "/consultation",
    title: "Consultation Scope Builder Form",
    description: "Interactive scope form & London office dossier card.",
    sortOrder: 1,
    visible: true,
    data: {
      formTitle: "Configure Your IT or Hardware Scope",
      submitLabel: "Generate Scope Brief",
    },
  },
]

export const defaultCmsProducts: CmsProductRecord[] = techCatalogProducts.map(
  (item, idx) => ({
    ...item,
    visible: true,
    sortOrder: idx,
  })
)

export function cloneDefault<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}
