import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface DualPillarShowcaseProps {
  data?: Record<string, unknown>
}

const defaultPillar1Points = [
  "Technical stack & system audits",
  "Software workflow integration",
  "Cloud workspace & backup design",
  "Ongoing IT service coordination",
]

const defaultPillar2Points = [
  "Commercial laptops & desktops",
  "External monitors & USB-C docks",
  "Switches, routers & office Wi-Fi",
  "Business OS & productivity licenses",
]

export function DualPillarShowcase({ data }: DualPillarShowcaseProps) {
  const pillar1Image = String(
    data?.pillar1Image || "/images/rt-dev-workstation.jpg"
  )
  const pillar1ImageAlt = String(
    data?.pillar1ImageAlt ||
      "Clean software engineering workstation with laptop and external monitor"
  )
  const pillar1Badge = String(
    data?.pillar1Badge || "TRACK 01 · SIC 62020 & 62090"
  )
  const pillar1Title = String(
    data?.pillar1Title ||
      "Vendor-Neutral IT Consultancy & Software Engineering Support."
  )
  const pillar1Summary = String(
    data?.pillar1Summary ||
      "Whether rationalising fragmented cloud subscriptions, scoping new internal tools, or setting up dependable office IT operations, we translate business requirements into clear technical architecture."
  )
  const pillar1Points =
    Array.isArray(data?.pillar1Points) && data.pillar1Points.length > 0
      ? data.pillar1Points.map(String)
      : defaultPillar1Points

  const pillar2Image = String(
    data?.pillar2Image || "/images/rt-dual-monitors.jpg"
  )
  const pillar2ImageAlt = String(
    data?.pillar2ImageAlt ||
      "Architectural modern office workstation with dual displays and ergonomic chairs"
  )
  const pillar2Badge = String(
    data?.pillar2Badge || "TRACK 02 · SIC 46510 & 47410"
  )
  const pillar2Title = String(
    data?.pillar2Title ||
      "Commercial Computers, Peripherals & Business Licensing Supply."
  )
  const pillar2Summary = String(
    data?.pillar2Summary ||
      "From single executive setups to standardised multi-seat team rollouts, we source compatible laptops, displays, docking stations, networking units, and software licenses in one consolidated quote."
  )
  const pillar2Points =
    Array.isArray(data?.pillar2Points) && data.pillar2Points.length > 0
      ? data.pillar2Points.map(String)
      : defaultPillar2Points

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-14 lg:gap-20">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl border bg-muted shadow-lg lg:col-span-6">
            {pillar1Image && (
              <Image
                src={pillar1Image}
                alt={pillar1ImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            )}
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            <Badge variant="cyber" className="w-fit font-mono font-semibold">
              {pillar1Badge}
            </Badge>
            <h2 className="type-h2 text-foreground">{pillar1Title}</h2>
            <p className="type-body text-muted-foreground">{pillar1Summary}</p>
            <ul className="grid gap-3 pt-1 text-sm text-foreground/90 sm:grid-cols-2">
              {pillar1Points.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-cyber" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Button
                variant="default"
                size="lg"
                render={<Link href="/services" />}
                nativeButton={false}
              >
                Explore IT &amp; Software Services
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-5 lg:order-1 lg:col-span-6">
            <Badge variant="default" className="w-fit font-mono font-semibold">
              {pillar2Badge}
            </Badge>
            <h2 className="type-h2 text-foreground">{pillar2Title}</h2>
            <p className="type-body text-muted-foreground">{pillar2Summary}</p>
            <ul className="grid gap-3 pt-1 text-sm text-foreground/90 sm:grid-cols-2">
              {pillar2Points.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Button
                variant="outline"
                size="lg"
                render={<Link href="/products" />}
                nativeButton={false}
              >
                Browse Hardware &amp; Licensing Products
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl border bg-muted shadow-lg lg:order-2 lg:col-span-6">
            {pillar2Image && (
              <Image
                src={pillar2Image}
                alt={pillar2ImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
