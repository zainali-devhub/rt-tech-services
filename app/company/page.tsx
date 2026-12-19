import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { SicRegistryDossier } from "@/components/sections/company/sic-registry-dossier"
import { StackAreasBand } from "@/components/sections/company/stack-areas-band"
import { TechCtaBanner } from "@/components/sections/shared/tech-cta-banner"
import { TechPageHeader } from "@/components/sections/shared/tech-page-header"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/company")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function CompanyPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/company")
  if (page && !page.visible) notFound()

  const hdr = sections["company.header"]
  const reg = sections["company.registry"]
  const stack = sections["company.stack"]
  const cta = sections["company.cta"]

  return (
    <main>
      {hdr?.visible !== false && (
        <TechPageHeader
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "Company & Stack"
          )}
          eyebrow={String(
            hdr?.data?.eyebrow ||
              `CO. NO. ${settings.companyNumber} · ${settings.address.city.toUpperCase()}`
          )}
          title={String(
            hdr?.data?.title ||
              "UK Corporate Accountability Across IT Advisory & Tech Supply."
          )}
          description={String(
            hdr?.data?.description ||
              `${settings.name} is an England & Wales limited company based in London, combining IT consultancy and commercial computer & software distribution.`
          )}
          specs={[
            { label: "Company No.", value: settings.companyNumber },
            { label: "Jurisdiction", value: "England & Wales" },
            {
              label: "Registered Hub",
              value: `${settings.address.city} · ${settings.address.postcode}`,
            },
            { label: "Classifications", value: "62020 · 62090 · 46510 · 47410" },
          ]}
        />
      )}

      {reg?.visible !== false && (
        <SicRegistryDossier data={reg?.data} settings={settings} />
      )}
      {stack?.visible !== false && <StackAreasBand data={stack?.data} />}

      {cta?.visible !== false && (
        <TechCtaBanner
          badge={String(cta?.data?.badge || "LONDON CONSULTATION DESK")}
          trackParam="combined"
          title={String(
            cta?.data?.title ||
              "Work With One Accountable London Tech Partner."
          )}
          description={String(
            cta?.data?.description ||
              "Whether scoping software integration or planning a multi-seat workstation rollout, start your technical brief online."
          )}
        />
      )}
    </main>
  )
}
