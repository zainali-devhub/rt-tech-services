import Image from "next/image"
import { Building2Icon, CheckCircle2Icon, MapPinIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { governancePoints, type GovernancePoint } from "@/data/rt-tech-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface SicCodeRow {
  code: string
  label: string
}

interface SicRegistryDossierProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function SicRegistryDossier({
  data,
  settings,
}: SicRegistryDossierProps) {
  const companyName = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const fullAddress = settings?.address.full ?? siteConfig.address.full

  const badge = String(data?.badge || "COMPANIES HOUSE RECORD")
  const image = String(data?.image || "/images/rt-consult-boardroom.jpg")
  const imageAlt = String(
    data?.imageAlt ||
      "IT consultancy specialists collaborating in a modern London conference room"
  )
  const sicCodes: SicCodeRow[] =
    Array.isArray(data?.sicCodes) && data.sicCodes.length > 0
      ? (data.sicCodes as SicCodeRow[])
      : siteConfig.sicCodes.map((s) => ({ ...s }))
  const points: GovernancePoint[] =
    Array.isArray(data?.points) && data.points.length > 0
      ? (data.points as GovernancePoint[])
      : governancePoints

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 rounded-2xl border bg-card p-6 shadow-xs md:p-8 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="cyber" className="font-mono font-semibold">
              {badge}
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              England &amp; Wales
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="type-h2 text-foreground">{companyName}</h2>
            <p className="text-sm text-muted-foreground">
              Official corporate incorporation details and registered business
              classifications.
            </p>
          </div>

          <div className="grid gap-4 rounded-xl border bg-muted/35 p-4 sm:grid-cols-2">
            <div>
              <span className="font-mono text-[11px] text-muted-foreground uppercase">
                Company Number
              </span>
              <p className="mt-1 flex items-center gap-2 font-mono text-lg font-bold text-primary">
                <Building2Icon className="size-4" />
                {companyNumber}
              </p>
            </div>
            <div>
              <span className="font-mono text-[11px] text-muted-foreground uppercase">
                Registered Office
              </span>
              <p className="mt-1 flex items-start gap-2 text-xs leading-relaxed text-foreground">
                <MapPinIcon className="mt-0.5 size-3.5 shrink-0 text-cyber" />
                <span>{fullAddress}</span>
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold text-cyber uppercase">
              Registered Nature of Business ({sicCodes.length} SIC Codes)
            </span>
            <div className="flex flex-col divide-y rounded-xl border">
              {sicCodes.map((sic) => (
                <div
                  key={sic.code}
                  className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="font-mono text-xs font-bold text-primary">
                    SIC {sic.code}
                  </span>
                  <span className="text-sm text-foreground/90 sm:text-right">
                    {sic.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl border bg-muted shadow-md">
            {image && (
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {points.map((point) => (
              <div
                key={point.code}
                className="flex flex-col gap-2 rounded-2xl border bg-card p-5"
              >
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyber">
                  <CheckCircle2Icon className="size-4" />
                  <span>{point.code}</span>
                </div>
                <h3 className="font-heading text-base font-semibold text-foreground">
                  {point.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
