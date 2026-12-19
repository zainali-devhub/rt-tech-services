import type { TechCatalogProduct } from "@/data/products-data"

export type SocialPlatform =
  | "linkedin"
  | "whatsapp"
  | "instagram"
  | "facebook"
  | "x"
  | "youtube"
  | "website"

export interface SocialLinkItem {
  id: string
  platform: SocialPlatform
  label: string
  url: string
  visible: boolean
}

export interface FooterNavLinkItem {
  id: string
  label: string
  href: string
  visible: boolean
}

export interface CmsSmtpConfig {
  enabled: boolean
  host: string
  port: number
  secure: boolean
  user: string
  pass?: string
  hasPassword?: boolean
  fromEmail?: string
  fromName?: string
}

export interface CmsSiteSettings {
  name: string
  shortName: string
  tagline: string
  description: string
  companyNumber: string
  sicCode: string
  sicDescription: string
  address: {
    street: string
    city: string
    region: string
    country: string
    postcode: string
    full: string
  }
  contact: {
    phone: string
    email: string
    hours: string
    enquiryRecipientEmail?: string
    enquiryCcEmail?: string
    customSmtp?: CmsSmtpConfig
  }
  branding: {
    logoLightUrl: string
    logoDarkUrl: string
    headerCtaLabel: string
    headerCtaHref: string
    footerStatement: string
    footerCtaLabel: string
    footerCtaHref: string
    copyrightNote: string
  }
  socials: SocialLinkItem[]
  footerLinksTitle: string
  footerLinks: FooterNavLinkItem[]
}

export interface CmsPageConfig {
  slug: string
  navLabel: string
  metaTitle: string
  metaDescription: string
  visible: boolean
  sortOrder: number
}

export interface CmsSectionRecord {
  id: string
  pageSlug: string
  title: string
  description: string
  sortOrder: number
  visible: boolean
  data: Record<string, unknown>
}

export interface CmsProductRecord extends TechCatalogProduct {
  visible: boolean
  sortOrder: number
}

export type EnquiryStatus = "new" | "reviewed" | "archived"

export interface CmsEnquiryRecord {
  id: string
  siteId: string
  referenceCode: string
  source: string
  customerName: string
  companyName: string
  email: string
  phone: string
  subject: string
  summaryText: string
  payload: Record<string, unknown>
  status: EnquiryStatus
  emailSent: boolean
  emailRecipient: string
  emailError: string
  createdAt: string
}

export interface CmsSnapshot {
  siteId: string
  settings: CmsSiteSettings
  pages: CmsPageConfig[]
  sections: Record<string, CmsSectionRecord>
  sectionList: CmsSectionRecord[]
  products: CmsProductRecord[]
  status: {
    dbConnected: boolean
    cloudinaryConfigured: boolean
    authConfigured: boolean
    envSmtpConfigured: boolean
    customSmtpConfigured: boolean
  }
}
