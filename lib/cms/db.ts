import { cache } from "react"
import { neon } from "@neondatabase/serverless"
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache"

import { isAuthConfigured } from "@/lib/cms/auth"
import {
  cleanupRemovedCloudinaryUrls,
  isCloudinaryConfigured,
} from "@/lib/cms/cloudinary"
import {
  cloneDefault,
  defaultCmsPages,
  defaultCmsProducts,
  defaultCmsSections,
  defaultCmsSettings,
} from "@/lib/cms/defaults"
import {
  isCustomSmtpConfigured,
  isEnvSmtpConfigured,
  sendEnquiryViaSmtp,
} from "@/lib/cms/enquiries"
import { getCmsSiteId } from "@/lib/cms/site"
import type {
  CmsEnquiryRecord,
  CmsPageConfig,
  CmsProductRecord,
  CmsSectionRecord,
  CmsSiteSettings,
  CmsSnapshot,
  EnquiryStatus,
} from "@/lib/cms/types"

const CMS_CACHE_TAG = "cms-snapshot"

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim())
}

function getSql() {
  const url = process.env.DATABASE_URL?.trim()
  if (!url) {
    throw new Error("DATABASE_URL is not configured.")
  }
  return neon(url)
}

let schemaInitPromise: Promise<void> | null = null
const seededSiteIds = new Set<string>()

async function ensureSharedTables(): Promise<void> {
  if (!schemaInitPromise) {
    schemaInitPromise = (async () => {
      const sql = getSql()

      await sql`
        CREATE TABLE IF NOT EXISTS site_cms_meta (
          site_id TEXT NOT NULL,
          key TEXT NOT NULL,
          value TEXT NOT NULL,
          PRIMARY KEY (site_id, key)
        )
      `
      await sql`
        CREATE TABLE IF NOT EXISTS site_cms_settings (
          site_id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
      await sql`
        CREATE TABLE IF NOT EXISTS site_cms_pages (
          site_id TEXT NOT NULL,
          slug TEXT NOT NULL,
          nav_label TEXT NOT NULL,
          meta_title TEXT NOT NULL,
          meta_description TEXT NOT NULL,
          visible BOOLEAN NOT NULL DEFAULT TRUE,
          sort_order INT NOT NULL DEFAULT 0,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (site_id, slug)
        )
      `
      await sql`
        CREATE TABLE IF NOT EXISTS site_cms_sections (
          site_id TEXT NOT NULL,
          id TEXT NOT NULL,
          page_slug TEXT NOT NULL,
          title TEXT NOT NULL,
          description TEXT NOT NULL DEFAULT '',
          sort_order INT NOT NULL DEFAULT 0,
          visible BOOLEAN NOT NULL DEFAULT TRUE,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (site_id, id)
        )
      `
      await sql`
        CREATE TABLE IF NOT EXISTS site_cms_products (
          site_id TEXT NOT NULL,
          id TEXT NOT NULL,
          sku TEXT NOT NULL,
          name TEXT NOT NULL,
          category TEXT NOT NULL,
          category_label TEXT NOT NULL,
          sort_order INT NOT NULL DEFAULT 0,
          visible BOOLEAN NOT NULL DEFAULT TRUE,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (site_id, id)
        )
      `
      await sql`
        CREATE TABLE IF NOT EXISTS site_cms_enquiries (
          id TEXT PRIMARY KEY,
          site_id TEXT NOT NULL,
          reference_code TEXT NOT NULL,
          source TEXT NOT NULL DEFAULT 'web-form',
          customer_name TEXT NOT NULL,
          company_name TEXT NOT NULL DEFAULT '',
          email TEXT NOT NULL,
          phone TEXT NOT NULL DEFAULT '',
          subject TEXT NOT NULL DEFAULT '',
          summary_text TEXT NOT NULL DEFAULT '',
          payload JSONB NOT NULL DEFAULT '{}'::jsonb,
          status TEXT NOT NULL DEFAULT 'new',
          email_sent BOOLEAN NOT NULL DEFAULT FALSE,
          email_recipient TEXT NOT NULL DEFAULT '',
          email_error TEXT NOT NULL DEFAULT '',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
      await sql`
        CREATE INDEX IF NOT EXISTS idx_site_cms_enquiries_site_created
        ON site_cms_enquiries (site_id, created_at DESC)
      `
    })().catch((err) => {
      schemaInitPromise = null
      throw err
    })
  }

  return schemaInitPromise
}

export async function ensureCmsSchema(): Promise<void> {
  if (!isDatabaseConfigured()) return
  await ensureSharedTables()

  const siteId = getCmsSiteId()
  if (seededSiteIds.has(siteId)) return

  const sql = getSql()
  const seededRows = await sql`
    SELECT value FROM site_cms_meta
    WHERE site_id = ${siteId} AND key = 'seeded_v1'
    LIMIT 1
  `

  if (seededRows.length === 0) {
    await sql`
      INSERT INTO site_cms_settings (site_id, data)
      VALUES (${siteId}, ${JSON.stringify(defaultCmsSettings)}::jsonb)
      ON CONFLICT (site_id) DO NOTHING
    `

    for (const page of defaultCmsPages) {
      await sql`
        INSERT INTO site_cms_pages (site_id, slug, nav_label, meta_title, meta_description, visible, sort_order)
        VALUES (${siteId}, ${page.slug}, ${page.navLabel}, ${page.metaTitle}, ${page.metaDescription}, ${page.visible}, ${page.sortOrder})
        ON CONFLICT (site_id, slug) DO NOTHING
      `
    }

    for (const section of defaultCmsSections) {
      await sql`
        INSERT INTO site_cms_sections (site_id, id, page_slug, title, description, sort_order, visible, data)
        VALUES (${siteId}, ${section.id}, ${section.pageSlug}, ${section.title}, ${section.description}, ${section.sortOrder}, ${section.visible}, ${JSON.stringify(section.data)}::jsonb)
        ON CONFLICT (site_id, id) DO NOTHING
      `
    }

    for (const prod of defaultCmsProducts) {
      await sql`
        INSERT INTO site_cms_products (site_id, id, sku, name, category, category_label, sort_order, visible, data)
        VALUES (${siteId}, ${prod.id}, ${prod.sku}, ${prod.name}, ${prod.category}, ${prod.categoryLabel}, ${prod.sortOrder}, ${prod.visible}, ${JSON.stringify(prod)}::jsonb)
        ON CONFLICT (site_id, id) DO NOTHING
      `
    }

    await sql`
      INSERT INTO site_cms_meta (site_id, key, value)
      VALUES (${siteId}, 'seeded_v1', '1')
      ON CONFLICT (site_id, key) DO NOTHING
    `
  }

  seededSiteIds.add(siteId)
}

export function buildDefaultSnapshot(): CmsSnapshot {
  const sectionsRecord: Record<string, CmsSectionRecord> = {}
  const sectionList = cloneDefault(defaultCmsSections)
  for (const s of sectionList) {
    sectionsRecord[s.id] = s
  }
  return {
    siteId: getCmsSiteId(),
    settings: cloneDefault(defaultCmsSettings),
    pages: cloneDefault(defaultCmsPages),
    sections: sectionsRecord,
    sectionList,
    products: cloneDefault(defaultCmsProducts),
    status: {
      dbConnected: false,
      cloudinaryConfigured: isCloudinaryConfigured(),
      authConfigured: isAuthConfigured(),
      envSmtpConfigured: isEnvSmtpConfigured(),
      customSmtpConfigured: false,
    },
  }
}

function sanitizeSettingsForPublic(settings: CmsSiteSettings): CmsSiteSettings {
  return {
    ...settings,
    contact: {
      phone: settings.contact.phone,
      email: settings.contact.email,
      hours: settings.contact.hours,
      enquiryRecipientEmail: settings.contact.enquiryRecipientEmail,
      enquiryCcEmail: settings.contact.enquiryCcEmail,
    },
  }
}

function sanitizeSettingsForAdmin(settings: CmsSiteSettings): CmsSiteSettings {
  const rawSmtp = settings.contact.customSmtp
  return {
    ...settings,
    contact: {
      ...settings.contact,
      customSmtp: rawSmtp
        ? {
            enabled: Boolean(rawSmtp.enabled),
            host: rawSmtp.host ?? "",
            port: Number(rawSmtp.port) || 587,
            secure: Boolean(rawSmtp.secure),
            user: rawSmtp.user ?? "",
            pass: "",
            hasPassword: Boolean(rawSmtp.pass?.trim()),
            fromEmail: rawSmtp.fromEmail ?? "",
            fromName: rawSmtp.fromName ?? "",
          }
        : undefined,
    },
  }
}

async function fetchSnapshotFromDb(includeAdminSmtp = false): Promise<CmsSnapshot> {
  if (!isDatabaseConfigured()) {
    return buildDefaultSnapshot()
  }

  const siteId = getCmsSiteId()

  try {
    await ensureCmsSchema()
    const sql = getSql()

    const [settingsRows, pageRows, sectionRows, productRows] = await Promise.all([
      sql`SELECT data FROM site_cms_settings WHERE site_id = ${siteId} LIMIT 1`,
      sql`SELECT slug, nav_label, meta_title, meta_description, visible, sort_order FROM site_cms_pages WHERE site_id = ${siteId} ORDER BY sort_order ASC`,
      sql`SELECT id, page_slug, title, description, sort_order, visible, data FROM site_cms_sections WHERE site_id = ${siteId} ORDER BY sort_order ASC`,
      sql`SELECT id, sku, name, category, category_label, sort_order, visible, data FROM site_cms_products WHERE site_id = ${siteId} ORDER BY sort_order ASC, name ASC`,
    ])

    const dbSettings = (settingsRows[0]?.data ?? {}) as Partial<CmsSiteSettings>
    const settings: CmsSiteSettings = {
      ...cloneDefault(defaultCmsSettings),
      ...dbSettings,
      address: {
        ...cloneDefault(defaultCmsSettings.address),
        ...(dbSettings.address ?? {}),
      },
      contact: {
        ...cloneDefault(defaultCmsSettings.contact),
        ...(dbSettings.contact ?? {}),
      },
      branding: {
        ...cloneDefault(defaultCmsSettings.branding),
        ...(dbSettings.branding ?? {}),
      },
      socials: Array.isArray(dbSettings.socials)
        ? dbSettings.socials
        : cloneDefault(defaultCmsSettings.socials),
      footerLinks: Array.isArray(dbSettings.footerLinks)
        ? dbSettings.footerLinks
        : cloneDefault(defaultCmsSettings.footerLinks),
    }

    const dbPagesMap = new Map<string, CmsPageConfig>()
    for (const r of pageRows) {
      dbPagesMap.set(String(r.slug), {
        slug: String(r.slug),
        navLabel: String(r.nav_label),
        metaTitle: String(r.meta_title),
        metaDescription: String(r.meta_description),
        visible: Boolean(r.visible),
        sortOrder: Number(r.sort_order),
      })
    }
    const pages: CmsPageConfig[] = defaultCmsPages.map(
      (def) => dbPagesMap.get(def.slug) ?? cloneDefault(def)
    )

    const dbSectionsMap = new Map<string, CmsSectionRecord>()
    for (const r of sectionRows) {
      dbSectionsMap.set(String(r.id), {
        id: String(r.id),
        pageSlug: String(r.page_slug),
        title: String(r.title),
        description: String(r.description ?? ""),
        sortOrder: Number(r.sort_order),
        visible: Boolean(r.visible),
        data: (r.data ?? {}) as Record<string, unknown>,
      })
    }
    const sectionList: CmsSectionRecord[] = defaultCmsSections.map((def) => {
      const stored = dbSectionsMap.get(def.id)
      if (!stored) return cloneDefault(def)
      return {
        ...cloneDefault(def),
        ...stored,
        data: {
          ...cloneDefault(def.data),
          ...stored.data,
        },
      }
    })

    const sections: Record<string, CmsSectionRecord> = {}
    for (const s of sectionList) {
      sections[s.id] = s
    }

    const products: CmsProductRecord[] = productRows.map((r) => {
      const d = (r.data ?? {}) as Record<string, unknown>
      return {
        id: String(r.id),
        sku: String(r.sku),
        sicCode: String(d.sicCode ?? "SIC 46510 / 47410"),
        name: String(r.name),
        category: (r.category as CmsProductRecord["category"]) ?? "workstations",
        categoryLabel: String(r.category_label),
        unitFormat: String(d.unitFormat ?? ""),
        moqUnits: Number(d.moqUnits ?? 1),
        seatTier: String(d.seatTier ?? "1–50 Seats"),
        availability:
          (d.availability as CmsProductRecord["availability"]) ?? "Available",
        compatibility: String(d.compatibility ?? "Commercial UK Standard"),
        image: String(d.image || "/images/rt-hardware-dell.jpg"),
        imageAlt: String(d.imageAlt || String(r.name)),
        description: String(d.description ?? ""),
        specs: Array.isArray(d.specs) ? d.specs.map(String) : [],
        visible: Boolean(r.visible),
        sortOrder: Number(r.sort_order),
      }
    })

    const customSmtpConfigured = isCustomSmtpConfigured(settings.contact.customSmtp)

    return {
      siteId,
      settings: includeAdminSmtp
        ? sanitizeSettingsForAdmin(settings)
        : sanitizeSettingsForPublic(settings),
      pages,
      sections,
      sectionList,
      products,
      status: {
        dbConnected: true,
        cloudinaryConfigured: isCloudinaryConfigured(),
        authConfigured: isAuthConfigured(),
        envSmtpConfigured: isEnvSmtpConfigured(),
        customSmtpConfigured,
      },
    }
  } catch (err) {
    console.error("CMS Neon read failed, serving defaults:", err)
    return buildDefaultSnapshot()
  }
}

const getCachedSnapshot = unstable_cache(
  async () => fetchSnapshotFromDb(false),
  [`cms-snapshot-v2-${getCmsSiteId()}`],
  {
    tags: [CMS_CACHE_TAG],
    revalidate: 3600,
  }
)

export const getCmsSnapshot = cache(async (): Promise<CmsSnapshot> => {
  if (!isDatabaseConfigured()) {
    return buildDefaultSnapshot()
  }
  return getCachedSnapshot()
})

export async function getAdminCmsSnapshot(): Promise<CmsSnapshot> {
  return fetchSnapshotFromDb(true)
}

async function getRawServerSettings(): Promise<CmsSiteSettings> {
  if (!isDatabaseConfigured()) return cloneDefault(defaultCmsSettings)
  try {
    await ensureCmsSchema()
    const sql = getSql()
    const siteId = getCmsSiteId()
    const rows = await sql`
      SELECT data FROM site_cms_settings WHERE site_id = ${siteId} LIMIT 1
    `
    const dbSettings = (rows[0]?.data ?? {}) as Partial<CmsSiteSettings>
    return {
      ...cloneDefault(defaultCmsSettings),
      ...dbSettings,
      address: {
        ...cloneDefault(defaultCmsSettings.address),
        ...(dbSettings.address ?? {}),
      },
      contact: {
        ...cloneDefault(defaultCmsSettings.contact),
        ...(dbSettings.contact ?? {}),
      },
      branding: {
        ...cloneDefault(defaultCmsSettings.branding),
        ...(dbSettings.branding ?? {}),
      },
      socials: Array.isArray(dbSettings.socials)
        ? dbSettings.socials
        : cloneDefault(defaultCmsSettings.socials),
      footerLinks: Array.isArray(dbSettings.footerLinks)
        ? dbSettings.footerLinks
        : cloneDefault(defaultCmsSettings.footerLinks),
    }
  } catch {
    return cloneDefault(defaultCmsSettings)
  }
}

export function invalidateCmsCache() {
  try {
    revalidateTag(CMS_CACHE_TAG, { expire: 0 })
    revalidatePath("/", "layout")
  } catch {
    // Ignore outside request context
  }
}

export async function saveCmsSettings(
  nextSettings: CmsSiteSettings
): Promise<CmsSiteSettings> {
  await ensureCmsSchema()
  const sql = getSql()
  const siteId = getCmsSiteId()

  const existing = await sql`
    SELECT data FROM site_cms_settings WHERE site_id = ${siteId} LIMIT 1
  `
  const prevData = (existing[0]?.data ?? {}) as Partial<CmsSiteSettings>
  const prevSmtp = prevData.contact?.customSmtp

  const incomingSmtp = nextSettings.contact.customSmtp
  const mergedCustomSmtp = incomingSmtp
    ? {
        enabled: Boolean(incomingSmtp.enabled),
        host: incomingSmtp.host?.trim() ?? "",
        port: Number(incomingSmtp.port) || 587,
        secure: Boolean(incomingSmtp.secure),
        user: incomingSmtp.user?.trim() ?? "",
        pass:
          incomingSmtp.pass?.trim() ||
          (incomingSmtp.host?.trim() ? prevSmtp?.pass?.trim() ?? "" : ""),
        fromEmail: incomingSmtp.fromEmail?.trim() ?? "",
        fromName: incomingSmtp.fromName?.trim() ?? "",
      }
    : prevSmtp

  const fullAddress =
    [
      nextSettings.address.street,
      nextSettings.address.city,
      nextSettings.address.country,
      nextSettings.address.postcode,
    ]
      .filter((p) => p?.trim())
      .join(", ") || nextSettings.address.full

  const normalized: CmsSiteSettings = {
    ...nextSettings,
    contact: {
      ...nextSettings.contact,
      ...(mergedCustomSmtp ? { customSmtp: mergedCustomSmtp } : {}),
    },
    address: {
      ...nextSettings.address,
      full: fullAddress,
    },
  }

  await sql`
    INSERT INTO site_cms_settings (site_id, data, updated_at)
    VALUES (${siteId}, ${JSON.stringify(normalized)}::jsonb, NOW())
    ON CONFLICT (site_id) DO UPDATE SET
      data = EXCLUDED.data,
      updated_at = NOW()
  `

  await cleanupRemovedCloudinaryUrls(prevData, normalized)
  invalidateCmsCache()
  return sanitizeSettingsForAdmin(normalized)
}

export async function saveCmsPage(page: CmsPageConfig): Promise<CmsPageConfig> {
  await ensureCmsSchema()
  const sql = getSql()
  const siteId = getCmsSiteId()

  await sql`
    INSERT INTO site_cms_pages (site_id, slug, nav_label, meta_title, meta_description, visible, sort_order, updated_at)
    VALUES (${siteId}, ${page.slug}, ${page.navLabel}, ${page.metaTitle}, ${page.metaDescription}, ${page.visible}, ${page.sortOrder}, NOW())
    ON CONFLICT (site_id, slug) DO UPDATE SET
      nav_label = EXCLUDED.nav_label,
      meta_title = EXCLUDED.meta_title,
      meta_description = EXCLUDED.meta_description,
      visible = EXCLUDED.visible,
      sort_order = EXCLUDED.sort_order,
      updated_at = NOW()
  `

  invalidateCmsCache()
  return page
}

export async function saveCmsSection(params: {
  id: string
  visible?: boolean
  data?: Record<string, unknown>
  resetToDefault?: boolean
}): Promise<CmsSectionRecord> {
  await ensureCmsSchema()
  const sql = getSql()
  const siteId = getCmsSiteId()

  const def = defaultCmsSections.find((s) => s.id === params.id)
  if (!def) {
    throw new Error(`Unknown CMS section id: ${params.id}`)
  }

  const existing = await sql`
    SELECT visible, data FROM site_cms_sections
    WHERE site_id = ${siteId} AND id = ${params.id}
    LIMIT 1
  `
  const prevData = existing[0]?.data ?? {}
  const prevVisible =
    existing[0]?.visible !== undefined ? Boolean(existing[0].visible) : def.visible

  const nextVisible =
    params.visible !== undefined ? Boolean(params.visible) : prevVisible
  const nextData = params.resetToDefault
    ? cloneDefault(def.data)
    : params.data ?? (prevData as Record<string, unknown>)

  await sql`
    INSERT INTO site_cms_sections (site_id, id, page_slug, title, description, sort_order, visible, data, updated_at)
    VALUES (${siteId}, ${def.id}, ${def.pageSlug}, ${def.title}, ${def.description}, ${def.sortOrder}, ${nextVisible}, ${JSON.stringify(nextData)}::jsonb, NOW())
    ON CONFLICT (site_id, id) DO UPDATE SET
      visible = EXCLUDED.visible,
      data = EXCLUDED.data,
      updated_at = NOW()
  `

  await cleanupRemovedCloudinaryUrls(prevData, nextData)
  invalidateCmsCache()

  return {
    ...cloneDefault(def),
    visible: nextVisible,
    data: nextData,
  }
}

export async function upsertCmsProduct(
  product: CmsProductRecord
): Promise<CmsProductRecord> {
  await ensureCmsSchema()
  const sql = getSql()
  const siteId = getCmsSiteId()

  const existing = await sql`
    SELECT data FROM site_cms_products
    WHERE site_id = ${siteId} AND id = ${product.id}
    LIMIT 1
  `
  const prevData = existing[0]?.data ?? null

  await sql`
    INSERT INTO site_cms_products (site_id, id, sku, name, category, category_label, sort_order, visible, data, updated_at)
    VALUES (
      ${siteId},
      ${product.id},
      ${product.sku},
      ${product.name},
      ${product.category},
      ${product.categoryLabel},
      ${product.sortOrder},
      ${product.visible},
      ${JSON.stringify(product)}::jsonb,
      NOW()
    )
    ON CONFLICT (site_id, id) DO UPDATE SET
      sku = EXCLUDED.sku,
      name = EXCLUDED.name,
      category = EXCLUDED.category,
      category_label = EXCLUDED.category_label,
      sort_order = EXCLUDED.sort_order,
      visible = EXCLUDED.visible,
      data = EXCLUDED.data,
      updated_at = NOW()
  `

  if (prevData) {
    await cleanupRemovedCloudinaryUrls(prevData, product)
  }
  invalidateCmsCache()
  return product
}

export async function deleteCmsProduct(id: string): Promise<boolean> {
  await ensureCmsSchema()
  const sql = getSql()
  const siteId = getCmsSiteId()

  const existing = await sql`
    SELECT data FROM site_cms_products
    WHERE site_id = ${siteId} AND id = ${id}
    LIMIT 1
  `
  if (existing.length === 0) return false

  await sql`
    DELETE FROM site_cms_products
    WHERE site_id = ${siteId} AND id = ${id}
  `
  await cleanupRemovedCloudinaryUrls(existing[0].data, null)
  invalidateCmsCache()
  return true
}

export async function bulkUpsertCmsProducts(
  items: CmsProductRecord[],
  mode: "upsert" | "skip-existing" = "upsert"
): Promise<{ inserted: number; updated: number; skipped: number }> {
  await ensureCmsSchema()
  const sql = getSql()
  const siteId = getCmsSiteId()

  const existingRows = await sql`
    SELECT id, sku, data FROM site_cms_products WHERE site_id = ${siteId}
  `
  const bySku = new Map<string, { id: string; data: unknown }>()
  for (const r of existingRows) {
    bySku.set(String(r.sku).trim().toLowerCase(), {
      id: String(r.id),
      data: r.data,
    })
  }

  let inserted = 0
  let updated = 0
  let skipped = 0

  for (const rawItem of items) {
    const skuKey = rawItem.sku.trim().toLowerCase()
    const match = bySku.get(skuKey)

    if (match && mode === "skip-existing") {
      skipped += 1
      continue
    }

    const record: CmsProductRecord = {
      ...rawItem,
      id: match?.id || rawItem.id,
    }

    await sql`
      INSERT INTO site_cms_products (site_id, id, sku, name, category, category_label, sort_order, visible, data, updated_at)
      VALUES (
        ${siteId},
        ${record.id},
        ${record.sku},
        ${record.name},
        ${record.category},
        ${record.categoryLabel},
        ${record.sortOrder},
        ${record.visible},
        ${JSON.stringify(record)}::jsonb,
        NOW()
      )
      ON CONFLICT (site_id, id) DO UPDATE SET
        sku = EXCLUDED.sku,
        name = EXCLUDED.name,
        category = EXCLUDED.category,
        category_label = EXCLUDED.category_label,
        sort_order = EXCLUDED.sort_order,
        visible = EXCLUDED.visible,
        data = EXCLUDED.data,
        updated_at = NOW()
    `

    if (match) {
      await cleanupRemovedCloudinaryUrls(match.data, record)
      updated += 1
    } else {
      bySku.set(skuKey, { id: record.id, data: record })
      inserted += 1
    }
  }

  invalidateCmsCache()
  return { inserted, updated, skipped }
}

export async function createCmsEnquiry(input: {
  referenceCode: string
  source?: string
  customerName: string
  companyName?: string
  email: string
  phone?: string
  subject?: string
  summaryText: string
  payload?: Record<string, unknown>
}): Promise<{
  id: string
  referenceCode: string
  savedToDb: boolean
  emailSent: boolean
  emailRecipient: string
  emailError: string
}> {
  const siteId = getCmsSiteId()
  const serverSettings = await getRawServerSettings()
  const mailResult = await sendEnquiryViaSmtp({
    settings: serverSettings,
    referenceCode: input.referenceCode,
    customerName: input.customerName,
    companyName: input.companyName ?? "",
    customerEmail: input.email,
    customerPhone: input.phone ?? "",
    subject: input.subject ?? "",
    summaryText: input.summaryText,
  })

  const id = `enq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`

  if (!isDatabaseConfigured()) {
    return {
      id,
      referenceCode: input.referenceCode,
      savedToDb: false,
      emailSent: mailResult.sent,
      emailRecipient: mailResult.recipient,
      emailError: mailResult.error,
    }
  }

  try {
    await ensureCmsSchema()
    const sql = getSql()
    await sql`
      INSERT INTO site_cms_enquiries (
        id, site_id, reference_code, source, customer_name, company_name,
        email, phone, subject, summary_text, payload, status,
        email_sent, email_recipient, email_error
      )
      VALUES (
        ${id},
        ${siteId},
        ${input.referenceCode},
        ${input.source ?? "web-form"},
        ${input.customerName},
        ${input.companyName ?? ""},
        ${input.email},
        ${input.phone ?? ""},
        ${input.subject ?? ""},
        ${input.summaryText},
        ${JSON.stringify(input.payload ?? {})}::jsonb,
        'new',
        ${mailResult.sent},
        ${mailResult.recipient},
        ${mailResult.error}
      )
    `
    return {
      id,
      referenceCode: input.referenceCode,
      savedToDb: true,
      emailSent: mailResult.sent,
      emailRecipient: mailResult.recipient,
      emailError: mailResult.error,
    }
  } catch (err) {
    console.error("Failed to save enquiry to Neon:", err)
    return {
      id,
      referenceCode: input.referenceCode,
      savedToDb: false,
      emailSent: mailResult.sent,
      emailRecipient: mailResult.recipient,
      emailError: mailResult.error,
    }
  }
}

export async function listCmsEnquiries(): Promise<CmsEnquiryRecord[]> {
  if (!isDatabaseConfigured()) return []
  await ensureCmsSchema()
  const sql = getSql()
  const siteId = getCmsSiteId()

  const rows = await sql`
    SELECT id, site_id, reference_code, source, customer_name, company_name,
           email, phone, subject, summary_text, payload, status,
           email_sent, email_recipient, email_error, created_at
    FROM site_cms_enquiries
    WHERE site_id = ${siteId}
    ORDER BY created_at DESC
    LIMIT 250
  `

  return rows.map((r) => ({
    id: String(r.id),
    siteId: String(r.site_id),
    referenceCode: String(r.reference_code),
    source: String(r.source ?? "web-form"),
    customerName: String(r.customer_name),
    companyName: String(r.company_name ?? ""),
    email: String(r.email),
    phone: String(r.phone ?? ""),
    subject: String(r.subject ?? ""),
    summaryText: String(r.summary_text ?? ""),
    payload: (r.payload ?? {}) as Record<string, unknown>,
    status: (r.status as EnquiryStatus) || "new",
    emailSent: Boolean(r.email_sent),
    emailRecipient: String(r.email_recipient ?? ""),
    emailError: String(r.email_error ?? ""),
    createdAt: new Date(String(r.created_at)).toISOString(),
  }))
}

export async function updateCmsEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<boolean> {
  if (!isDatabaseConfigured()) return false
  await ensureCmsSchema()
  const sql = getSql()
  const siteId = getCmsSiteId()

  const rows = await sql`
    UPDATE site_cms_enquiries
    SET status = ${status}
    WHERE site_id = ${siteId} AND id = ${id}
    RETURNING id
  `
  return rows.length > 0
}

export async function deleteCmsEnquiry(id: string): Promise<boolean> {
  if (!isDatabaseConfigured()) return false
  await ensureCmsSchema()
  const sql = getSql()
  const siteId = getCmsSiteId()

  const rows = await sql`
    DELETE FROM site_cms_enquiries
    WHERE site_id = ${siteId} AND id = ${id}
    RETURNING id
  `
  return rows.length > 0
}

export async function testCmsSmtpSend(overrideRecipient?: string) {
  const serverSettings = await getRawServerSettings()
  return sendEnquiryViaSmtp({
    settings: serverSettings,
    referenceCode: `TEST-${Math.floor(1000 + Math.random() * 9000)}`,
    customerName: "CMS Admin Verification",
    companyName: serverSettings.name,
    customerEmail:
      overrideRecipient?.trim() ||
      serverSettings.contact.enquiryRecipientEmail?.trim() ||
      serverSettings.contact.email?.trim() ||
      process.env.CMS_ADMIN_EMAIL?.trim() ||
      "test@example.com",
    customerPhone: "",
    subject: "SMTP Configuration Test",
    summaryText: `This is a live SMTP verification email from ${serverSettings.name} CMS (${getCmsSiteId()}).`,
    overrideRecipient,
  })
}
