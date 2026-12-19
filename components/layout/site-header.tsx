"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRightIcon, MenuIcon } from "lucide-react"

import { BrandLogo } from "@/components/layout/brand-logo"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { CmsPageConfig, CmsSiteSettings } from "@/lib/cms/types"
import { cn } from "@/lib/utils"

interface SiteHeaderProps {
  settings: CmsSiteSettings
  pages: CmsPageConfig[]
}

export function SiteHeader({ settings, pages }: SiteHeaderProps) {
  const pathname = usePathname()

  if (pathname.startsWith("/admin")) {
    return null
  }

  const visiblePages = pages.filter((p) => p.visible)
  const ctaHref = settings.branding.headerCtaHref || "/consultation"
  const ctaVisible =
    Boolean(settings.branding.headerCtaLabel?.trim()) &&
    (ctaHref === "/" ||
      visiblePages.some((p) => p.slug === ctaHref) ||
      !ctaHref.startsWith("/"))

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/88 backdrop-blur-xl">
      <div className="site-container flex h-20 items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <BrandLogo
            name={settings.name}
            logoLightUrl={settings.branding.logoLightUrl}
            logoDarkUrl={settings.branding.logoDarkUrl}
          />

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-0.5 border-l pl-4 xl:flex 2xl:gap-1 2xl:pl-6"
          >
            {visiblePages
              .filter((item) => item.slug !== ctaHref)
              .map((item, idx) => {
                const isActive =
                  item.slug === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.slug)

                return (
                  <Link
                    key={item.slug}
                    href={item.slug}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors 2xl:gap-2 2xl:px-3.5",
                      isActive
                        ? "bg-primary/12 font-semibold text-foreground"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[11px]",
                        isActive ? "text-cyber" : "text-muted-foreground/70"
                      )}
                    >
                      0{idx + 1}
                    </span>
                    <span>{item.navLabel}</span>
                  </Link>
                )
              })}
          </nav>
        </div>

        <nav
          aria-label="Primary Navigation Compact"
          className="hidden items-center gap-0.5 lg:flex xl:hidden"
        >
          {visiblePages
            .filter((item) => item.slug !== ctaHref)
            .map((item) => {
              const isActive =
                item.slug === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.slug)

              return (
                <Link
                  key={item.slug}
                  href={item.slug}
                  className={cn(
                    "rounded-lg px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors",
                    isActive
                      ? "bg-primary/12 font-semibold text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.navLabel}
                </Link>
              )
            })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Badge
            variant="outline"
            className="hidden font-mono text-[11px] 2xl:inline-flex"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-cyber"
            />
            {settings.address.city.toUpperCase()} · {settings.address.postcode}
          </Badge>

          <ThemeToggle />

          {ctaVisible && (
            <Button
              variant="default"
              size="default"
              className="hidden sm:inline-flex"
              render={<Link href={ctaHref} />}
              nativeButton={false}
            >
              {settings.branding.headerCtaLabel}
              <ArrowUpRightIcon data-icon="inline-end" />
            </Button>
          )}

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 sm:w-96">
              <SheetHeader className="text-left">
                <SheetTitle>{settings.name}</SheetTitle>
                <SheetDescription>
                  {settings.tagline} ({settings.address.postcode})
                </SheetDescription>
              </SheetHeader>
              <Separator />
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col gap-1.5 px-4 py-4"
              >
                {visiblePages.map((item, idx) => {
                  const isActive =
                    item.slug === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.slug)

                  return (
                    <SheetClose
                      key={item.slug}
                      render={
                        <Link
                          href={item.slug}
                          className={cn(
                            "flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-medium transition-colors",
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "text-foreground hover:bg-muted"
                          )}
                        />
                      }
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="font-mono text-xs opacity-70">
                          0{idx + 1}
                        </span>
                        <span>{item.navLabel}</span>
                      </span>
                      <ArrowUpRightIcon className="size-4 opacity-70" />
                    </SheetClose>
                  )
                })}
              </nav>
              <Separator />
              <div className="mt-auto flex flex-col gap-3 p-4">
                <div className="rounded-lg bg-muted p-3.5 text-xs text-muted-foreground">
                  <p className="font-mono font-semibold text-foreground">
                    London Registered Office
                  </p>
                  <p className="mt-1">{settings.address.full}</p>
                  <p className="mt-1 font-mono">Co. No. {settings.companyNumber}</p>
                  {settings.contact.email && (
                    <p className="mt-1">{settings.contact.email}</p>
                  )}
                  {settings.contact.phone && (
                    <p className="mt-0.5">{settings.contact.phone}</p>
                  )}
                </div>
                {ctaVisible && (
                  <SheetClose
                    render={
                      <Button
                        variant="default"
                        size="lg"
                        className="w-full"
                        render={<Link href={ctaHref} />}
                        nativeButton={false}
                      />
                    }
                  >
                    {settings.branding.headerCtaLabel}
                  </SheetClose>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
