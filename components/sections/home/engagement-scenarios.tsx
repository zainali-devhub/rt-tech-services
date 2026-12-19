import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { engagementScenarios, type EngagementScenario } from "@/data/rt-tech-data"

interface EngagementScenariosProps {
  data?: Record<string, unknown>
}

export function EngagementScenarios({ data }: EngagementScenariosProps) {
  const eyebrow = String(data?.eyebrow || "Typical UK Commercial Engagements")
  const headline = String(
    data?.headline || "How Businesses Combine Our IT Services & Tech Supply."
  )
  const description = String(
    data?.description ||
      "Representative commercial scenarios illustrating how advisory consultancy and hardware/software procurement work in practice."
  )
  const ctaLabel = String(data?.ctaLabel || "Explore Service Scopes")
  const items: EngagementScenario[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as EngagementScenario[])
      : engagementScenarios

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="type-eyebrow text-cyber">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>
          {ctaLabel && (
            <Button
              variant="outline"
              size="lg"
              render={<Link href="/services" />}
              nativeButton={false}
            >
              {ctaLabel}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          )}
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          {items.map((scenario) => (
            <article
              key={scenario.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border bg-card"
            >
              <div>
                <div className="relative aspect-16/10 w-full overflow-hidden border-b bg-muted">
                  {scenario.image && (
                    <Image
                      src={scenario.image}
                      alt={scenario.imageAlt || scenario.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  )}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge variant="cyber" className="font-mono font-semibold">
                      {scenario.tag}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-col gap-3 p-6">
                  <span className="font-mono text-xs text-muted-foreground">
                    SIC {scenario.sic}
                  </span>
                  <h3 className="font-heading text-xl font-semibold leading-snug text-foreground">
                    {scenario.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {scenario.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 border-t bg-tech-surface/40 p-6">
                <ul className="flex flex-col gap-2 text-xs text-foreground/85">
                  {(scenario.scopeBullets ?? []).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2Icon className="mt-0.5 size-3.5 shrink-0 text-cyber" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  render={<Link href="/consultation" />}
                  nativeButton={false}
                >
                  Request Similar Scope
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
