import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { ScopeBuilder } from "@/components/sections/consultation/scope-builder"
import { TechPageHeader } from "@/components/sections/shared/tech-page-header"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/consultation")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

function ScopeBuilderSkeleton() {
  return (
    <section className="section-pad bg-background">
      <div className="site-container grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Card>
            <CardHeader className="gap-3">
              <Skeleton className="h-5 w-44" />
              <Skeleton className="h-8 w-3/4" />
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-28 w-full" />
              <Skeleton className="h-12 w-56" />
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-4">
          <Card>
            <CardHeader className="gap-3">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-7 w-2/3" />
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-16 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default async function ConsultationPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/consultation")
  if (page && !page.visible) notFound()

  const hdr = sections["consultation.header"]
  const bld = sections["consultation.builder"]

  return (
    <main>
      {hdr?.visible !== false && (
        <TechPageHeader
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "Book Consultation"
          )}
          eyebrow={String(hdr?.data?.eyebrow || "SCOPE & PROCUREMENT DESK")}
          title={String(
            hdr?.data?.title ||
              "Configure Your Technical Consultation or Supply Brief."
          )}
          description={String(
            hdr?.data?.description ||
              "Select your IT consultancy or hardware procurement track, add scale and scope details, and generate a structured brief for our London team."
          )}
          specs={[
            { label: "Advisory Track", value: "SIC 62020 · 62090" },
            { label: "Supply Track", value: "SIC 46510 · 47410" },
            {
              label: "Registered Base",
              value: `${settings.address.city} · ${settings.address.postcode}`,
            },
            { label: "Entity", value: `Co. ${settings.companyNumber}` },
          ]}
        />
      )}

      {bld?.visible !== false && (
        <Suspense fallback={<ScopeBuilderSkeleton />}>
          <ScopeBuilder settings={settings} data={bld?.data} />
        </Suspense>
      )}
    </main>
  )
}
