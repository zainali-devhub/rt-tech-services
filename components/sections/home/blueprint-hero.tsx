"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  TerminalIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

const heroServiceTracks = [
  { label: "Select IT service or supply track", value: null },
  { label: "IT & Software Consultancy (SIC 62020)", value: "consultancy" },
  { label: "IT Operations & Services (SIC 62090)", value: "operations" },
  { label: "Commercial Hardware & Peripherals (46510)", value: "supplies" },
  { label: "Software Licensing & Combined Scope", value: "combined" },
]

const heroTeamScales = [
  { label: "Select team or project scale", value: null },
  { label: "1–10 Seats / Small Team", value: "1-10" },
  { label: "11–50 Seats / Growing SME", value: "11-50" },
  { label: "51+ Seats / Enterprise Rollout", value: "51-plus" },
  { label: "Focused Advisory / Audit Project", value: "advisory" },
]

interface BlueprintHeroProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function BlueprintHero({ data, settings }: BlueprintHeroProps) {
  const router = useRouter()
  const [track, setTrack] = React.useState<string | null>(null)
  const [scale, setScale] = React.useState<string | null>(null)
  const [brief, setBrief] = React.useState("")

  const name = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode

  const badgeLocation = String(data?.badgeLocation || `LONDON · ${postcode}`)
  const badgeCompany = String(data?.badgeCompany || `CO. NO. ${companyNumber}`)
  const headline = String(
    data?.headline || "IT Consultancy, Software Services & Tech Supply"
  )
  const headlineHighlight = String(data?.headlineHighlight || "for UK Business.")
  const description = String(
    data?.description ||
      `${name} pairs practical software and IT consultancy with commercial computer, peripheral, and licensing supply from Central London across the UK.`
  )
  const primaryCtaLabel = String(
    data?.primaryCtaLabel || "Explore IT & Software"
  )
  const primaryCtaHref = String(data?.primaryCtaHref || "/services")
  const secondaryCtaLabel = String(
    data?.secondaryCtaLabel || "Explore Hardware Products"
  )
  const secondaryCtaHref = String(data?.secondaryCtaHref || "/products")
  const heroImage = String(data?.heroImage || "/images/rt-hero-executive.jpg")
  const heroImageAlt = String(
    data?.heroImageAlt ||
      "Executive dark walnut office workstation with silver commercial laptop"
  )
  const launcherTag = String(data?.launcherTag || "CONSULTATION LAUNCHER")
  const launcherTitle = String(
    data?.launcherTitle || "Start Your Tech Consultation"
  )
  const launcherDescription = String(
    data?.launcherDescription ||
      "Choose your IT or hardware requirement to pre-fill your scope brief."
  )

  function handleConsultationContinue(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (track) params.set("track", track)
    if (scale) params.set("scale", scale)
    if (brief.trim()) params.set("brief", brief.trim())
    const query = params.toString()
    router.push(query ? `/consultation?${query}` : "/consultation")
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-obsidian text-obsidian-foreground">
      {heroImage && (
        <Image
          src={heroImage}
          alt={heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-obsidian/88 via-obsidian/58 to-obsidian/22"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/35"
      />

      <div className="site-container relative z-10 py-14 md:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="cyber" className="font-mono font-semibold">
                <TerminalIcon />
                {badgeLocation}
              </Badge>
              <Badge
                variant="outline"
                className="border-white/25 bg-obsidian/65 font-mono text-xs text-white backdrop-blur-xs"
              >
                {badgeCompany}
              </Badge>
            </div>

            <h1 className="max-w-3xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-balance text-white sm:text-5xl xl:text-[3.5rem]">
              {headline}{" "}
              {headlineHighlight && (
                <span className="whitespace-nowrap">{headlineHighlight}</span>
              )}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              {primaryCtaLabel && (
                <Button
                  variant="default"
                  size="lg"
                  render={<Link href={primaryCtaHref} />}
                  nativeButton={false}
                >
                  {primaryCtaLabel}
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              )}
              {secondaryCtaLabel && (
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-obsidian/55 text-white backdrop-blur-xs hover:bg-white/15 hover:text-white"
                  render={<Link href={secondaryCtaHref} />}
                  nativeButton={false}
                >
                  {secondaryCtaLabel}
                </Button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-sm text-white/85">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2Icon className="size-4 shrink-0 text-cyber" />
                IT Consultancy (62020)
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2Icon className="size-4 shrink-0 text-cyber" />
                IT Services (62090)
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2Icon className="size-4 shrink-0 text-cyber" />
                Hardware &amp; Software Supply (46510)
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl md:p-7">
              <div className="flex flex-col gap-1.5 border-b border-slate-200 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-700">
                    {launcherTag}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    London · {postcode}
                  </span>
                </div>
                <h2 className="pt-1 font-heading text-xl font-bold text-slate-900 md:text-2xl">
                  {launcherTitle}
                </h2>
                <p className="text-sm text-slate-600">{launcherDescription}</p>
              </div>

              <form
                onSubmit={handleConsultationContinue}
                className="flex flex-col gap-5 pt-5"
              >
                <FieldGroup>
                  <Field>
                    <FieldLabel
                      htmlFor="hero-track-select"
                      className="text-slate-800"
                    >
                      Service / Supply Track
                    </FieldLabel>
                    <Select
                      items={heroServiceTracks}
                      value={track}
                      onValueChange={(val) => setTrack(val)}
                    >
                      <SelectTrigger
                        id="hero-track-select"
                        className="w-full border-slate-300 bg-white text-slate-900 data-placeholder:text-slate-500 dark:bg-white dark:hover:bg-slate-50"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {heroServiceTracks.map((item) => (
                            <SelectItem
                              key={item.value ?? "placeholder"}
                              value={item.value}
                            >
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field>
                    <FieldLabel
                      htmlFor="hero-scale-select"
                      className="text-slate-800"
                    >
                      Team / Project Scale
                    </FieldLabel>
                    <Select
                      items={heroTeamScales}
                      value={scale}
                      onValueChange={(val) => setScale(val)}
                    >
                      <SelectTrigger
                        id="hero-scale-select"
                        className="w-full border-slate-300 bg-white text-slate-900 data-placeholder:text-slate-500 dark:bg-white dark:hover:bg-slate-50"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {heroTeamScales.map((item) => (
                            <SelectItem
                              key={item.value ?? "placeholder"}
                              value={item.value}
                            >
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field>
                    <FieldLabel
                      htmlFor="hero-brief-input"
                      className="text-slate-800"
                    >
                      Brief Requirement
                    </FieldLabel>
                    <Input
                      id="hero-brief-input"
                      placeholder="e.g. 20 business laptops + Microsoft 365 setup"
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      className="border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 dark:bg-white"
                    />
                  </Field>
                </FieldGroup>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-white hover:bg-primary/90"
                >
                  Continue to Consultation
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
