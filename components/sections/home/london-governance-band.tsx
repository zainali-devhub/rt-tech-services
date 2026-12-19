import Link from "next/link"
import { ArrowRightIcon, Building2Icon, MapPinIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { governancePoints, type GovernancePoint } from "@/data/rt-tech-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface LondonGovernanceBandProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function LondonGovernanceBand({
  data,
  settings,
}: LondonGovernanceBandProps) {
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const name = settings?.name ?? siteConfig.name
  const fullAddress = settings?.address.full ?? siteConfig.address.full

  const badge = String(data?.badge || "LONDON OFFICE")
  const headline = String(
    data?.headline || "Registered in Central London for UK Commercial Clients."
  )
  const description = String(
    data?.description ||
      `${name} operates with transparent England & Wales incorporation across software consultancy and commercial tech distribution.`
  )
  const ctaLabel = String(data?.ctaLabel || "Company Profile & SIC Specs")
  const points: GovernancePoint[] =
    Array.isArray(data?.points) && data.points.length > 0
      ? (data.points as GovernancePoint[])
      : governancePoints

  return (
    <section className="section-pad border-t bg-muted/25">
      <div className="site-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-5 rounded-2xl border bg-card p-7 lg:col-span-5 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="cyber" className="font-mono font-semibold">
              {badge}
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              Co. {companyNumber}
            </span>
          </div>

          <h2 className="type-h2 text-foreground">{headline}</h2>

          <p className="type-body text-muted-foreground">{description}</p>

          <div className="flex flex-col gap-3 rounded-xl border bg-tech-surface p-4 text-sm">
            <p className="flex items-start gap-2.5 text-foreground">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-cyber" />
              <span>{fullAddress}</span>
            </p>
            <p className="flex items-center gap-2.5 font-mono text-xs text-muted-foreground">
              <Building2Icon className="size-4 shrink-0 text-primary" />
              <span>Company No. {companyNumber}</span>
            </p>
          </div>

          {ctaLabel && (
            <div className="pt-1">
              <Button
                variant="outline"
                size="lg"
                render={<Link href="/company" />}
                nativeButton={false}
              >
                {ctaLabel}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {points.map((point) => (
            <div
              key={point.code}
              className="flex flex-col gap-2.5 rounded-2xl border bg-card p-6"
            >
              <span className="font-mono text-xs font-semibold text-cyber">
                {point.code}
              </span>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {point.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
