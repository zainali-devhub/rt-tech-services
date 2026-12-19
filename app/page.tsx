import type { Metadata } from "next"

import { BentoSolutions } from "@/components/sections/home/bento-solutions"
import { BlueprintHero } from "@/components/sections/home/blueprint-hero"
import { ConsultationStrip } from "@/components/sections/home/consultation-strip"
import { DualPillarShowcase } from "@/components/sections/home/dual-pillar-showcase"
import { EngagementScenarios } from "@/components/sections/home/engagement-scenarios"
import { LifecycleRail } from "@/components/sections/home/lifecycle-rail"
import { LondonGovernanceBand } from "@/components/sections/home/london-governance-band"
import { SicCapabilityBand } from "@/components/sections/home/sic-capability-band"
import { TechCapabilitiesMatrix } from "@/components/sections/home/tech-capabilities-matrix"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function HomePage() {
  const { settings, sections } = await getCmsSnapshot()

  return (
    <main>
      {sections["home.hero"]?.visible !== false && (
        <BlueprintHero data={sections["home.hero"]?.data} settings={settings} />
      )}
      {sections["home.sicBand"]?.visible !== false && (
        <SicCapabilityBand data={sections["home.sicBand"]?.data} />
      )}
      {sections["home.dualPillar"]?.visible !== false && (
        <DualPillarShowcase data={sections["home.dualPillar"]?.data} />
      )}
      {sections["home.lifecycle"]?.visible !== false && (
        <LifecycleRail data={sections["home.lifecycle"]?.data} />
      )}
      {sections["home.bento"]?.visible !== false && (
        <BentoSolutions data={sections["home.bento"]?.data} />
      )}
      {sections["home.capabilities"]?.visible !== false && (
        <TechCapabilitiesMatrix data={sections["home.capabilities"]?.data} />
      )}
      {sections["home.scenarios"]?.visible !== false && (
        <EngagementScenarios data={sections["home.scenarios"]?.data} />
      )}
      {sections["home.governance"]?.visible !== false && (
        <LondonGovernanceBand
          data={sections["home.governance"]?.data}
          settings={settings}
        />
      )}
      {sections["home.strip"]?.visible !== false && (
        <ConsultationStrip data={sections["home.strip"]?.data} />
      )}
    </main>
  )
}
