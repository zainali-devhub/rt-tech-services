import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckCircle2Icon, LayersIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { consultancyModules, type ConsultancyModule } from "@/data/rt-phase2-data"

interface ConsultancyTracksProps {
  data?: Record<string, unknown>
}

export function ConsultancyTracks({ data }: ConsultancyTracksProps) {
  const indexEyebrow = String(data?.indexEyebrow || "Practice Index")
  const indexTitle = String(
    data?.indexTitle || "Consultancy & Software Modules"
  )
  const indexDescription = String(
    data?.indexDescription ||
      "Jump directly to any technical discipline covered under SIC 62020 and 62090."
  )
  const modules: ConsultancyModule[] =
    Array.isArray(data?.modules) && data.modules.length > 0
      ? (data.modules as ConsultancyModule[])
      : consultancyModules

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <aside className="flex flex-col gap-5 rounded-2xl border bg-card p-6 lg:sticky lg:top-28 lg:col-span-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold text-cyber uppercase">
              {indexEyebrow}
            </span>
            <h2 className="font-heading text-xl font-bold text-foreground">
              {indexTitle}
            </h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {indexDescription}
            </p>
          </div>

          <Separator />

          <nav aria-label="Consultancy Modules" className="flex flex-col gap-2">
            {modules.map((mod) => (
              <a
                key={mod.id}
                href={`#${mod.id}`}
                className="flex items-center justify-between gap-3 rounded-xl border bg-muted/30 px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-muted/60"
              >
                <span>{mod.title}</span>
                <span className="shrink-0 font-mono text-[11px] text-cyber">
                  {mod.code}
                </span>
              </a>
            ))}
          </nav>

          <Button
            variant="default"
            size="lg"
            className="w-full"
            render={<Link href="/consultation?track=consultancy" />}
            nativeButton={false}
          >
            Scope a Consultancy Project
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </aside>

        <div className="flex flex-col gap-8 lg:col-span-8">
          {modules.map((mod) => (
            <article
              key={mod.id}
              id={mod.id}
              className="scroll-mt-28 overflow-hidden rounded-2xl border bg-card shadow-xs"
            >
              <div className="relative aspect-21/9 w-full overflow-hidden border-b bg-muted">
                {mod.image && (
                  <Image
                    src={mod.image}
                    alt={mod.imageAlt || mod.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover"
                  />
                )}
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant="cyber" className="font-mono font-semibold">
                    {mod.code}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-white/25 bg-obsidian/75 font-mono text-white backdrop-blur-xs"
                  >
                    {mod.sic}
                  </Badge>
                </div>
              </div>

              <div className="flex flex-col gap-6 p-6 md:p-8">
                <div className="flex flex-col gap-2.5">
                  <h2 className="type-h3 text-foreground">{mod.title}</h2>
                  <p className="type-body text-muted-foreground">
                    {mod.summary}
                  </p>
                </div>

                <Separator />

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                      <LayersIcon className="size-3.5" />
                      Key Deliverables
                    </span>
                    <ul className="flex flex-col gap-2 text-sm text-foreground/90">
                      {(mod.deliverables ?? []).map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyber uppercase">
                      <CheckCircle2Icon className="size-3.5" />
                      Business Outcomes
                    </span>
                    <ul className="flex flex-col gap-2 text-sm text-foreground/90">
                      {(mod.outcomes ?? []).map((o) => (
                        <li key={o} className="flex items-start gap-2">
                          <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-cyber" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
