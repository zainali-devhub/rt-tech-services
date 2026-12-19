"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRightIcon, CheckCircle2Icon, LayersIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { pipelineStages, type PipelineStage } from "@/data/rt-tech-data"

interface LifecycleRailProps {
  data?: Record<string, unknown>
}

export function LifecycleRail({ data }: LifecycleRailProps) {
  const [track, setTrack] = React.useState<"consultancy" | "supplies">(
    "consultancy"
  )

  const eyebrow = String(
    data?.eyebrow || "Engineering & Procurement Lifecycle"
  )
  const headline = String(
    data?.headline || "Clear Execution From Initial Brief to Production Handover."
  )
  const description = String(
    data?.description ||
      "Toggle between our IT consultancy delivery cycle and our B2B hardware & software procurement workflow."
  )

  const consultancyList: PipelineStage[] =
    Array.isArray(data?.consultancyStages) && data.consultancyStages.length > 0
      ? (data.consultancyStages as PipelineStage[])
      : pipelineStages.consultancy

  const supplyList: PipelineStage[] =
    Array.isArray(data?.supplyStages) && data.supplyStages.length > 0
      ? (data.supplyStages as PipelineStage[])
      : pipelineStages.supplies

  const stages = track === "consultancy" ? consultancyList : supplyList

  return (
    <section className="section-pad border-t bg-background">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="type-eyebrow text-cyber">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>

          <ToggleGroup
            variant="outline"
            value={[track]}
            onValueChange={(vals) => {
              if (vals[0] === "consultancy" || vals[0] === "supplies") {
                setTrack(vals[0])
              }
            }}
            className="flex-wrap rounded-xl bg-muted/40 p-1"
          >
            <ToggleGroupItem value="consultancy" className="h-10 px-4">
              IT Consultancy Flow
            </ToggleGroupItem>
            <ToggleGroupItem value="supplies" className="h-10 px-4">
              Hardware Supply Flow
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {stages.map((stage) => (
            <article
              key={stage.step}
              className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border bg-card p-6 shadow-xs transition-all hover:border-primary/50 md:p-8"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="default" className="font-mono font-semibold">
                      PHASE {stage.step}
                    </Badge>
                    <Badge variant="outline" className="font-mono text-xs">
                      {stage.sic}
                    </Badge>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-heading text-4xl leading-none font-extrabold text-foreground/10 transition-colors group-hover:text-primary/25"
                  >
                    {stage.step}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="type-h3 text-foreground">{stage.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {stage.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <Separator />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-muted-foreground uppercase">
                      <LayersIcon className="size-3.5 text-primary" />
                      Client Inputs
                    </span>
                    <ul className="flex flex-col gap-1.5 text-xs text-foreground/85">
                      {(stage.inputs ?? []).map((inp) => (
                        <li key={inp} className="flex items-start gap-2">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                          <span>{inp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyber uppercase">
                      <CheckCircle2Icon className="size-3.5" />
                      Deliverables
                    </span>
                    <ul className="flex flex-col gap-1.5 text-xs text-foreground/85">
                      {(stage.outputs ?? []).map((out) => (
                        <li key={out} className="flex items-start gap-2">
                          <CheckCircle2Icon className="mt-0.5 size-3.5 shrink-0 text-cyber" />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-end">
          <Button
            variant="outline"
            size="lg"
            render={<Link href={`/consultation?track=${track}`} />}
            nativeButton={false}
          >
            Start a {track === "consultancy" ? "Consultancy" : "Supply"} Brief
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
