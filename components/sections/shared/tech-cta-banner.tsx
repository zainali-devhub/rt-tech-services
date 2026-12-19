import Link from "next/link"
import { ArrowRightIcon, TerminalIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface TechCtaBannerProps {
  badge?: string
  title: string
  description: string
  trackParam?: "consultancy" | "supplies" | "combined"
}

export function TechCtaBanner({
  badge = "LONDON CONSULTATION DESK",
  title,
  description,
  trackParam = "consultancy",
}: TechCtaBannerProps) {
  return (
    <section className="section-pad-sm border-t bg-obsidian text-obsidian-foreground">
      <div className="site-container flex flex-col justify-between gap-8 rounded-2xl border border-white/15 bg-white/5 p-8 md:p-12 lg:flex-row lg:items-center">
        <div className="flex max-w-2xl flex-col gap-3.5">
          <Badge variant="cyber" className="w-fit font-mono font-semibold">
            <TerminalIcon />
            {badge}
          </Badge>
          <h2 className="type-h2 text-white">{title}</h2>
          <p className="type-lead text-obsidian-foreground/80">{description}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:items-end">
          <Button
            variant="default"
            size="xl"
            className="w-full xl:w-auto"
            render={<Link href={`/consultation?track=${trackParam}`} />}
            nativeButton={false}
          >
            Book Technical Consultation
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white xl:w-auto"
            render={<Link href="/company" />}
            nativeButton={false}
          >
            View Company & Stack
          </Button>
        </div>
      </div>
    </section>
  )
}
