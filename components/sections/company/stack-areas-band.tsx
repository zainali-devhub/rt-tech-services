import { CheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { stackCoverageAreas, type StackArea } from "@/data/rt-phase3-data"

interface StackAreasBandProps {
  data?: Record<string, unknown>
}

export function StackAreasBand({ data }: StackAreasBandProps) {
  const eyebrow = String(data?.eyebrow || "Technical Coverage Overview")
  const headline = String(
    data?.headline ||
      "Practical Scope Across Cloud, Software, Endpoints & Networks."
  )
  const description = String(
    data?.description ||
      "A clear summary of the core domains our consultancy and procurement tracks support for commercial organisations."
  )
  const areas: StackArea[] =
    Array.isArray(data?.areas) && data.areas.length > 0
      ? (data.areas as StackArea[])
      : stackCoverageAreas

  return (
    <section className="section-pad border-t bg-muted/25">
      <div className="site-container flex flex-col gap-10">
        <div className="flex max-w-3xl flex-col gap-3">
          <p className="type-eyebrow text-cyber">{eyebrow}</p>
          <h2 className="type-h2 text-foreground">{headline}</h2>
          <p className="type-body text-muted-foreground">{description}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((area) => (
            <div
              key={area.code}
              className="flex flex-col gap-4 rounded-2xl border bg-card p-6"
            >
              <Badge variant="outline" className="w-fit font-mono text-[11px]">
                {area.code}
              </Badge>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {area.title}
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                {(area.items ?? []).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-cyber" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
