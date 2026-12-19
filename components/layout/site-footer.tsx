"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowRightIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  Share2Icon,
} from "lucide-react"

import { BrandLogo } from "@/components/layout/brand-logo"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { CmsPageConfig, CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface SiteFooterProps {
  settings: CmsSiteSettings
  pages: CmsPageConfig[]
}

export function SiteFooter({ settings, pages }: SiteFooterProps) {
  const pathname = usePathname()

  if (pathname.startsWith("/admin")) {
    return null
  }

  const visiblePages = pages.filter((p) => p.visible)
  const visibleSocials = settings.socials.filter(
    (s) => s.visible && s.url?.trim()
  )
  const visibleFooterLinks = settings.footerLinks.filter(
    (l) => l.visible && l.label?.trim()
  )
  const footerCtaHref = settings.branding.footerCtaHref || "/consultation"

  return (
    <footer className="border-t border-white/12 bg-obsidian text-obsidian-foreground">
      <div className="site-container section-pad-sm flex flex-col gap-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <BrandLogo
              inverted
              name={settings.name}
              logoLightUrl={settings.branding.logoLightUrl}
              logoDarkUrl={settings.branding.logoDarkUrl}
            />
            <p className="max-w-md text-sm leading-relaxed text-obsidian-foreground/75">
              {settings.branding.footerStatement || settings.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Badge
                variant="outline"
                className="border-white/25 bg-white/5 font-mono text-xs text-obsidian-foreground"
              >
                Co. No. {settings.companyNumber}
              </Badge>
              {siteConfig.sicCodes.map((sic) => (
                <Badge
                  key={sic.code}
                  variant="outline"
                  className="border-white/15 bg-white/8 font-mono text-xs text-obsidian-foreground/90"
                >
                  SIC {sic.code}
                </Badge>
              ))}
            </div>
            {visibleSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {visibleSocials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-obsidian-foreground/90 transition-colors hover:border-cyber hover:text-cyber"
                  >
                    {soc.platform === "website" ? (
                      <GlobeIcon className="size-3.5" />
                    ) : (
                      <Share2Icon className="size-3.5" />
                    )}
                    <span className="capitalize">
                      {soc.label || soc.platform}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 lg:col-span-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-cyber uppercase">
              Directory
            </span>
            <ul className="flex flex-col gap-2.5 text-sm text-obsidian-foreground/80">
              {visiblePages.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.slug}
                    className="transition-colors hover:text-cyber"
                  >
                    {item.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
            {visibleFooterLinks.length > 0 && (
              <>
                <span className="mt-2 font-mono text-xs font-semibold tracking-wider text-cyber uppercase">
                  {settings.footerLinksTitle || "Tech Categories"}
                </span>
                <ul className="flex flex-col gap-1.5 text-xs text-obsidian-foreground/75">
                  {visibleFooterLinks.map((fl) => (
                    <li key={fl.id}>
                      <Link href={fl.href} className="hover:text-cyber">
                        {fl.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <span className="font-mono text-xs font-semibold tracking-wider text-cyber uppercase">
              Registered {settings.address.city} Office
            </span>
            <div className="flex items-start gap-2.5 text-sm text-obsidian-foreground/85">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-cyber" />
              <span>{settings.address.full}</span>
            </div>
            {settings.contact.email && (
              <a
                href={`mailto:${settings.contact.email}`}
                className="inline-flex items-center gap-2.5 text-sm text-obsidian-foreground/90 transition-colors hover:text-cyber"
              >
                <MailIcon className="size-4 shrink-0 text-cyber" />
                <span>{settings.contact.email}</span>
              </a>
            )}
            {settings.contact.phone && (
              <a
                href={`tel:${settings.contact.phone}`}
                className="inline-flex items-center gap-2.5 text-sm text-obsidian-foreground/90 transition-colors hover:text-cyber"
              >
                <PhoneIcon className="size-4 shrink-0 text-cyber" />
                <span>{settings.contact.phone}</span>
              </a>
            )}
            {settings.branding.footerCtaLabel && (
              <Link
                href={footerCtaHref}
                className="inline-flex w-fit items-center gap-2 pt-2 text-xs font-semibold text-cyber transition-opacity hover:opacity-85"
              >
                <span>{settings.branding.footerCtaLabel}</span>
                <ArrowRightIcon className="size-3.5" />
              </Link>
            )}
          </div>
        </div>

        <Separator className="bg-white/12" />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-obsidian-foreground/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {settings.name} ·{" "}
            {settings.branding.copyrightNote || "Registered in England & Wales."}
          </p>
          <p className="font-mono">
            IT Consultancy ({settings.sicCode}) &amp; Tech Wholesale (46510)
          </p>
        </div>
      </div>
    </footer>
  )
}
