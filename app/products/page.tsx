import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { TechProductsCatalogue } from "@/components/sections/products/tech-products-catalogue"
import { TechCtaBanner } from "@/components/sections/shared/tech-cta-banner"
import { TechPageHeader } from "@/components/sections/shared/tech-page-header"
import { Skeleton } from "@/components/ui/skeleton"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/products")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

function TechProductsSkeleton() {
  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-8">
        <Skeleton className="h-44 w-full rounded-3xl" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className="h-96 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function ProductsPage() {
  const { pages, sections, products } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/products")
  if (page && !page.visible) notFound()

  const hdr = sections["products.header"]
  const dir = sections["products.directory"]
  const cta = sections["products.cta"]
  const visibleProducts = products.filter((p) => p.visible !== false)

  return (
    <main>
      {hdr?.visible !== false && (
        <TechPageHeader
          breadcrumbLabel={String(hdr?.data?.breadcrumbLabel || "Products")}
          eyebrow={String(
            hdr?.data?.eyebrow || "SIC 46510 & 47410 · TECH SUPPLY DIRECTORY"
          )}
          title={String(
            hdr?.data?.title ||
              "Commercial Hardware, Displays, Networking & Software Licensing."
          )}
          description={String(
            hdr?.data?.description ||
              "Filter verified workstation specifications, enterprise connectivity units, and business software seats — then pre-fill our Scope Builder directly."
          )}
        />
      )}

      {dir?.visible !== false && (
        <Suspense fallback={<TechProductsSkeleton />}>
          <TechProductsCatalogue products={visibleProducts} data={dir?.data} />
        </Suspense>
      )}

      {cta?.visible !== false && (
        <TechCtaBanner
          badge={String(cta?.data?.badge || "CUSTOM IT PROCUREMENT")}
          trackParam="supplies"
          title={String(
            cta?.data?.title ||
              "Need Multi-Seat Fleet Pricing or Architecture Pairing?"
          )}
          description={String(
            cta?.data?.description ||
              "Combine laptops, monitors, network racks, and software licensing into one unified London quote."
          )}
        />
      )}
    </main>
  )
}
