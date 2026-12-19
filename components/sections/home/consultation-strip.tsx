"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowRightIcon, TerminalIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

interface ConsultationStripProps {
  data?: Record<string, unknown>
}

export function ConsultationStrip({ data }: ConsultationStripProps) {
  const router = useRouter()
  const [track, setTrack] = React.useState("consultancy")
  const [brief, setBrief] = React.useState("")

  const badge = String(data?.badge || "SCOPE BUILDER")
  const headline = String(
    data?.headline || "Start an IT Project or Hardware Supply Brief."
  )
  const description = String(
    data?.description ||
      "Pick a track and enter a quick summary — we'll pre-populate your full consultation scope form."
  )

  function handleLaunch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    params.set("track", track)
    if (brief.trim()) params.set("brief", brief.trim())
    router.push(`/consultation?${params.toString()}`)
  }

  return (
    <section className="section-pad-sm border-t bg-obsidian text-obsidian-foreground">
      <div className="site-container">
        <form
          onSubmit={handleLaunch}
          className="grid items-center gap-8 rounded-2xl border border-white/12 bg-card p-7 text-card-foreground md:p-10 lg:grid-cols-12"
        >
          <div className="flex flex-col gap-3 lg:col-span-6">
            <Badge variant="cyber" className="w-fit font-mono font-semibold">
              <TerminalIcon />
              {badge}
            </Badge>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <ToggleGroup
              variant="outline"
              value={[track]}
              onValueChange={(vals) => {
                if (vals[0]) setTrack(vals[0])
              }}
              className="flex-wrap"
            >
              <ToggleGroupItem value="consultancy" className="h-10 px-4">
                IT &amp; Software Consultancy
              </ToggleGroupItem>
              <ToggleGroupItem value="supplies" className="h-10 px-4">
                Hardware &amp; Licensing
              </ToggleGroupItem>
              <ToggleGroupItem value="combined" className="h-10 px-4">
                Combined Scope
              </ToggleGroupItem>
            </ToggleGroup>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                placeholder="e.g. 15 business laptops + Microsoft 365 setup..."
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" variant="default" size="lg" className="h-11">
                Continue
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
