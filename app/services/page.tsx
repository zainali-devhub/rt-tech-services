import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ConsultancyTracks } from "@/components/sections/services/consultancy-tracks"
import { EngagementMatrix } from "@/components/sections/services/engagement-matrix"
import { TechCtaBanner } from "@/components/sections/shared/tech-cta-banner"
import { TechPageHeader } from "@/components/sections/shared/tech-page-header"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/services")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function ServicesPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/services")
  if (page && !page.visible) notFound()

  const hdr = sections["services.header"]
  const tracks = sections["services.tracks"]
  const models = sections["services.models"]
  const cta = sections["services.cta"]

  return (
    <main>
      {hdr?.visible !== false && (
        <TechPageHeader
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "IT & Software"
          )}
          eyebrow={String(hdr?.data?.eyebrow || "SIC 62020 & 62090 PRACTICE")}
          title={String(
            hdr?.data?.title ||
              "IT Consultancy, Software Architecture & Technical Operations."
          )}
          description={String(
            hdr?.data?.description ||
              "Structured advisory, software workflow integration, and dependable IT service activities designed for commercial teams across London and the UK."
          )}
          specs={[
            { label: "Advisory SIC", value: "62020 · IT Consultancy" },
            { label: "Operations SIC", value: "62090 · IT Service Ops" },
            {
              label: "Location",
              value: `${settings.address.city} · ${settings.address.postcode}`,
            },
            { label: "Engagement", value: "Audit · Project · Retainer" },
          ]}
        />
      )}

      {tracks?.visible !== false && <ConsultancyTracks data={tracks?.data} />}
      {models?.visible !== false && <EngagementMatrix data={models?.data} />}

      {cta?.visible !== false && (
        <TechCtaBanner
          badge={String(cta?.data?.badge || "LONDON CONSULTATION DESK")}
          trackParam="consultancy"
          title={String(
            cta?.data?.title ||
              "Need Clear Technical Direction or Software Support?"
          )}
          description={String(
            cta?.data?.description ||
              "Share your current stack, bottlenecks, or deployment goals — we'll outline a structured, jargon-free consultation scope."
          )}
        />
      )}
    </main>
  )
}
