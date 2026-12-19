"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { techDomainGroups, type TechDomainGroup } from "@/data/rt-tech-data"

interface TechCapabilitiesMatrixProps {
  data?: Record<string, unknown>
}

export function TechCapabilitiesMatrix({ data }: TechCapabilitiesMatrixProps) {
  const eyebrow = String(data?.eyebrow || "Technical Domains & Stock Scope")
  const headline = String(
    data?.headline ||
      "Practical Coverage Across Software, Cloud, Endpoints & Networks."
  )
  const ctaLabel = String(data?.ctaLabel || "Browse Hardware Products")
  const ctaHref = String(data?.ctaHref || "/products")
  const groups: TechDomainGroup[] =
    Array.isArray(data?.groups) && data.groups.length > 0
      ? (data.groups as TechDomainGroup[])
      : techDomainGroups

  const [activeId, setActiveId] = React.useState(groups[0]?.id ?? "")

  return (
    <section className="section-pad border-y bg-muted/25">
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

        <Tabs
          value={activeId}
          onValueChange={(val) => setActiveId(val)}
          className="gap-6"
        >
          <TabsList>
            {groups.map((group) => (
              <TabsTrigger key={group.id} value={group.id}>
                {group.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {groups.map((group) => (
            <TabsContent key={group.id} value={group.id}>
              <div className="grid items-center gap-8 rounded-2xl border bg-card p-6 md:p-8 lg:grid-cols-12">
                <div className="flex flex-col gap-3 lg:col-span-5">
                  <Badge variant="cyber" className="w-fit font-mono font-semibold">
                    {group.sic}
                  </Badge>
                  <h3 className="type-h3 text-foreground">{group.label}</h3>
                  <p className="type-body text-muted-foreground">
                    {group.summary}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                  {(group.capabilities ?? []).map((cap) => (
                    <div
                      key={cap}
                      className="flex items-center gap-2.5 rounded-xl border bg-tech-surface/75 px-4 py-3 text-sm font-medium text-foreground"
                    >
                      <CheckIcon className="size-4 shrink-0 text-cyber" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
