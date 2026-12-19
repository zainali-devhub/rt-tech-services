import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { bentoSolutions, type BentoSolution } from "@/data/rt-tech-data"
import { cn } from "@/lib/utils"

interface BentoSolutionsProps {
  data?: Record<string, unknown>
}

export function BentoSolutions({ data }: BentoSolutionsProps) {
  const eyebrow = String(
    data?.eyebrow || "Unified Capabilities · Advisory & Supply"
  )
  const headline = String(
    data?.headline ||
      "End-to-End Technology Services & Commercial Hardware Delivery."
  )
  const ctaLabel = String(data?.ctaLabel || "All Services & Scopes")
  const ctaHref = String(data?.ctaHref || "/services")
  const items: BentoSolution[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as BentoSolution[])
      : bentoSolutions

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="type-eyebrow text-cyber">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
          </div>
          {ctaLabel && (
            <Button
              variant="outline"
              size="lg"
              render={<Link href={ctaHref} />}
              nativeButton={false}
            >
              {ctaLabel}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {items.map((item) => {
            const colClass =
              item.span === "wide"
                ? "lg:col-span-7"
                : item.span === "medium"
                  ? "lg:col-span-5"
                  : "lg:col-span-4"

            return (
              <article
                key={item.id}
                className={cn(
                  "flex flex-col justify-between overflow-hidden rounded-2xl border bg-card transition-colors hover:border-primary/45",
                  colClass
                )}
              >
                {item.image && (
                  <div className="relative aspect-16/9 w-full overflow-hidden border-b bg-muted">
                    <Image
                      src={item.image}
                      alt={item.imageAlt ?? item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge
                        variant="outline"
                        className="border-white/25 bg-obsidian/80 font-mono text-[11px] text-white backdrop-blur-xs"
                      >
                        SIC {item.sic}
                      </Badge>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-cyber uppercase">
                        {item.eyebrow}
                      </span>
                      {!item.image && (
                        <Badge
                          variant="secondary"
                          className="font-mono text-[11px]"
                        >
                          SIC {item.sic}
                        </Badge>
                      )}
                    </div>

                    <h3 className="type-h3 text-foreground">{item.title}</h3>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-2 border-t pt-4 text-xs text-muted-foreground">
                    {(item.deliverables ?? []).map((del) => (
                      <li key={del} className="flex items-start gap-2">
                        <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-cyber" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
