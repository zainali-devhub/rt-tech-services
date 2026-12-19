"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import {
  Building2Icon,
  CheckCircle2Icon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PrinterIcon,
  RotateCcwIcon,
  SendIcon,
  TerminalIcon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  consultationScaleItems,
  consultationScopeTags,
  consultationTrackOptions,
} from "@/data/rt-phase3-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface ScopeFormState {
  track: string
  scale: string | null
  scopeTags: string[]
  brief: string
  companyName: string
  contactName: string
  email: string
  location: string
}

type ScopeErrors = Partial<
  Record<"companyName" | "contactName" | "email", string>
>

function initialScopeFromTrack(track: string): string[] {
  if (track === "supplies") return ["workstations", "peripherals"]
  if (track === "operations") return ["architecture", "networking"]
  if (track === "combined") return ["architecture", "workstations", "licensing"]
  return ["architecture", "software"]
}

function createScopeRefCode(): string {
  return `RT-${Math.floor(1000 + Math.random() * 9000)}`
}

interface ScopeBuilderProps {
  settings?: CmsSiteSettings
  data?: Record<string, unknown>
}

export function ScopeBuilder({ settings, data }: ScopeBuilderProps) {
  const activeName = settings?.name ?? siteConfig.name
  const activeCompanyNo = settings?.companyNumber ?? siteConfig.companyNumber
  const activeAddress = settings?.address.full ?? siteConfig.address.full
  const activePostcode = settings?.address.postcode ?? siteConfig.address.postcode
  const activeEmail = settings?.contact.email ?? siteConfig.contact.email
  const activePhone = settings?.contact.phone ?? siteConfig.contact.phone
  const formTitle = String(
    data?.formTitle || "Configure Your IT or Hardware Scope"
  )
  const submitLabel = String(
    data?.submitLabel || "Generate Consultation Scope Brief"
  )

  const searchParams = useSearchParams()

  const trackParam = searchParams.get("track")
  const scaleParam = searchParams.get("scale")
  const briefParam = searchParams.get("brief") ?? ""

  const validTrack = consultationTrackOptions.some((t) => t.value === trackParam)
    ? (trackParam as string)
    : "consultancy"

  const validScale = consultationScaleItems.some((s) => s.value === scaleParam)
    ? scaleParam
    : null

  const [form, setForm] = React.useState<ScopeFormState>({
    track: validTrack,
    scale: validScale,
    scopeTags: initialScopeFromTrack(validTrack),
    brief: briefParam,
    companyName: "",
    contactName: "",
    email: "",
    location: "",
  })

  const [errors, setErrors] = React.useState<ScopeErrors>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [submitMeta, setSubmitMeta] = React.useState<{
    savedToDb: boolean
    emailSent: boolean
  } | null>(null)
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null)
  const [copied, setCopied] = React.useState(false)

  const hasPrefill = Boolean(trackParam || scaleParam || briefParam)

  function updateField<K extends keyof ScopeFormState>(
    key: K,
    value: ScopeFormState[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  function toggleTag(id: string) {
    setForm((prev) => ({
      ...prev,
      scopeTags: prev.scopeTags.includes(id)
        ? prev.scopeTags.filter((item) => item !== id)
        : [...prev.scopeTags, id],
    }))
  }

  function validate(): ScopeErrors {
    const next: ScopeErrors = {}
    if (!form.companyName.trim()) {
      next.companyName = "Please enter your company or organisation name."
    }
    if (!form.contactName.trim()) {
      next.contactName = "Please enter a contact name."
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      next.email = "Please enter a valid business email address."
    }
    return next
  }

  const trackLabel =
    consultationTrackOptions.find((t) => t.value === form.track)?.label ??
    form.track
  const scaleLabel =
    consultationScaleItems.find((s) => s.value === form.scale)?.label ??
    "Not specified"
  const tagLabels = form.scopeTags.map(
    (id) => consultationScopeTags.find((t) => t.id === id)?.label ?? id
  )

  function buildScopeBrief(refCode: string) {
    return [
      `Consultation Reference: ${refCode}`,
      `Recipient: ${activeName} (Co. ${activeCompanyNo})`,
      `Client: ${form.companyName} (${form.contactName})`,
      `Business Email: ${form.email}`,
      `UK Location / Postcode: ${form.location || "Not specified"}`,
      `Primary Track: ${trackLabel}`,
      `Team / Project Scale: ${scaleLabel}`,
      `Scope Areas: ${tagLabels.length ? tagLabels.join(", ") : "General"}`,
      `Requirements Brief: ${form.brief || "Initial technical consultation requested"}`,
    ].join("\n")
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    const refCode = createScopeRefCode()
    const summaryText = buildScopeBrief(refCode)

    setSubmitting(true)
    try {
      const res = await fetch("/api/cms/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceCode: refCode,
          source: "consultation-scope-builder",
          customerName: form.contactName,
          companyName: form.companyName,
          email: form.email,
          subject: `${trackLabel} Scope (${form.companyName})`,
          summaryText,
          payload: {
            track: form.track,
            scale: form.scale,
            scopeTags: form.scopeTags,
            location: form.location,
          },
        }),
      })
      if (res.ok) {
        const payload = (await res.json()) as {
          savedToDb?: boolean
          emailSent?: boolean
        }
        setSubmitMeta({
          savedToDb: Boolean(payload.savedToDb),
          emailSent: Boolean(payload.emailSent),
        })
      } else {
        setSubmitMeta(null)
      }
    } catch {
      setSubmitMeta(null)
    } finally {
      setSubmitting(false)
      setSubmittedRef(refCode)
    }
  }

  async function handleCopy() {
    if (!submittedRef) return
    try {
      await navigator.clipboard.writeText(buildScopeBrief(submittedRef))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Interactive Scope Builder / Submitted Output */}
        <div className="lg:col-span-8">
          {submittedRef ? (
            <Card className="border-primary/30 shadow-md">
              <CardHeader className="border-b pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="cyber" className="font-mono font-semibold">
                    SCOPE BRIEF READY
                  </Badge>
                  <span className="font-mono text-xs font-semibold text-primary">
                    Ref: {submittedRef}
                  </span>
                </div>
                <CardTitle className="pt-2 text-2xl">
                  Technical Consultation Brief Prepared
                </CardTitle>
                <CardDescription>
                  Copy or print your formatted IT or hardware procurement scope
                  below.
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-6">
                <Alert>
                  <CheckCircle2Icon className="text-cyber" />
                  <AlertTitle>
                    {trackLabel} — {form.companyName}
                  </AlertTitle>
                  <AlertDescription>
                    Prepared for {form.contactName} ({form.email}) ·{" "}
                    {activeName} ({activePostcode}).
                    {submitMeta?.emailSent
                      ? " Scope brief saved and forwarded to our advisory desk."
                      : submitMeta?.savedToDb
                        ? " Saved securely to our consultation system."
                        : ""}
                  </AlertDescription>
                </Alert>

                <div className="rounded-xl border bg-muted/45 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
                  {buildScopeBrief(submittedRef)}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {activeEmail && (
                    <Button
                      variant="default"
                      size="lg"
                      render={
                        <a
                          href={`mailto:${activeEmail}?subject=${encodeURIComponent(`Consultation ${submittedRef}: ${form.companyName}`)}&body=${encodeURIComponent(buildScopeBrief(submittedRef))}`}
                        />
                      }
                      nativeButton={false}
                    >
                      <MailIcon data-icon="inline-start" />
                      Send via Email
                    </Button>
                  )}

                  <Button
                    type="button"
                    variant={activeEmail ? "outline" : "default"}
                    size="lg"
                    onClick={handleCopy}
                  >
                    {copied ? (
                      <>
                        <CheckIcon data-icon="inline-start" />
                        Copied Brief
                      </>
                    ) : (
                      <>
                        <CopyIcon data-icon="inline-start" />
                        Copy Scope Brief
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => window.print()}
                  >
                    <PrinterIcon data-icon="inline-start" />
                    Print Brief
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    onClick={() => {
                      setSubmittedRef(null)
                      setCopied(false)
                    }}
                  >
                    <RotateCcwIcon data-icon="inline-start" />
                    Edit Scope
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="shadow-sm">
              <CardHeader className="border-b pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary" className="font-mono text-xs">
                    TECHNICAL SCOPE & PROCUREMENT FORM
                  </Badge>
                  {hasPrefill && (
                    <Badge variant="cyber" className="font-mono font-semibold">
                      Pre-Filled From Hero
                    </Badge>
                  )}
                </div>
                <CardTitle className="pt-1 text-2xl">{formTitle}</CardTitle>
                <CardDescription>
                  Select your primary track, scale, and requirements to generate
                  a structured brief for {activeName}.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-8"
                  noValidate
                >
                  <FieldSet>
                    <FieldLegend>1. Track, Scale & Scope Areas</FieldLegend>
                    <FieldGroup>
                      <div className="flex flex-col gap-2.5">
                        <span className="text-sm font-medium text-foreground">
                          Primary Engagement Track
                        </span>
                        <ToggleGroup
                          variant="outline"
                          value={[form.track]}
                          onValueChange={(vals) => {
                            if (vals[0]) updateField("track", vals[0])
                          }}
                          className="w-full flex-wrap"
                        >
                          {consultationTrackOptions.map((opt) => (
                            <ToggleGroupItem
                              key={opt.value}
                              value={opt.value}
                              className="h-10 px-4"
                            >
                              {opt.label}
                            </ToggleGroupItem>
                          ))}
                        </ToggleGroup>
                      </div>

                      <Field>
                        <FieldLabel htmlFor="cons-scale">
                          Team / Project Scale
                        </FieldLabel>
                        <Select
                          items={consultationScaleItems}
                          value={form.scale}
                          onValueChange={(val) => updateField("scale", val)}
                        >
                          <SelectTrigger id="cons-scale" className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent alignItemWithTrigger={false}>
                            <SelectGroup>
                              {consultationScaleItems.map((item) => (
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

                      <div className="flex flex-col gap-2.5">
                        <span className="text-sm font-medium text-foreground">
                          Scope Components
                        </span>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {consultationScopeTags.map((tag) => (
                            <Field
                              key={tag.id}
                              orientation="horizontal"
                              className="rounded-xl border bg-muted/30 p-3.5"
                            >
                              <Checkbox
                                id={`scope-${tag.id}`}
                                checked={form.scopeTags.includes(tag.id)}
                                onCheckedChange={() => toggleTag(tag.id)}
                              />
                              <FieldLabel
                                htmlFor={`scope-${tag.id}`}
                                className="text-sm font-medium"
                              >
                                {tag.label}
                              </FieldLabel>
                            </Field>
                          ))}
                        </div>
                      </div>

                      <Field>
                        <FieldLabel htmlFor="cons-brief">
                          Project Requirements or Hardware List
                        </FieldLabel>
                        <Textarea
                          id="cons-brief"
                          placeholder="Outline software objectives, seat count, preferred workstation specs, or timeline..."
                          value={form.brief}
                          onChange={(e) => updateField("brief", e.target.value)}
                        />
                      </Field>
                    </FieldGroup>
                  </FieldSet>

                  <Separator />

                  <FieldSet>
                    <FieldLegend>2. Organisation Contact Details</FieldLegend>
                    <FieldGroup>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field data-invalid={!!errors.companyName || undefined}>
                          <FieldLabel htmlFor="cons-company">
                            Company / Organisation *
                          </FieldLabel>
                          <Input
                            id="cons-company"
                            placeholder="e.g. Bloomsbury Partners Ltd"
                            value={form.companyName}
                            aria-invalid={!!errors.companyName || undefined}
                            onChange={(e) =>
                              updateField("companyName", e.target.value)
                            }
                          />
                          {errors.companyName && (
                            <FieldError>{errors.companyName}</FieldError>
                          )}
                        </Field>

                        <Field data-invalid={!!errors.contactName || undefined}>
                          <FieldLabel htmlFor="cons-contact">
                            Contact Name *
                          </FieldLabel>
                          <Input
                            id="cons-contact"
                            placeholder="Full name"
                            value={form.contactName}
                            aria-invalid={!!errors.contactName || undefined}
                            onChange={(e) =>
                              updateField("contactName", e.target.value)
                            }
                          />
                          {errors.contactName && (
                            <FieldError>{errors.contactName}</FieldError>
                          )}
                        </Field>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field data-invalid={!!errors.email || undefined}>
                          <FieldLabel htmlFor="cons-email">
                            Business Email *
                          </FieldLabel>
                          <Input
                            id="cons-email"
                            type="email"
                            placeholder="tech@yourcompany.co.uk"
                            value={form.email}
                            aria-invalid={!!errors.email || undefined}
                            onChange={(e) => updateField("email", e.target.value)}
                          />
                          {errors.email && (
                            <FieldError>{errors.email}</FieldError>
                          )}
                        </Field>

                        <Field>
                          <FieldLabel htmlFor="cons-location">
                            UK City / Postcode
                          </FieldLabel>
                          <Input
                            id="cons-location"
                            placeholder="e.g. London WC1N"
                            value={form.location}
                            onChange={(e) =>
                              updateField("location", e.target.value)
                            }
                          />
                        </Field>
                      </div>
                    </FieldGroup>
                  </FieldSet>

                  <Button
                    type="submit"
                    variant="default"
                    size="xl"
                    disabled={submitting}
                    className="w-full sm:w-fit"
                  >
                    {submitting ? "Submitting Brief..." : submitLabel}
                    <SendIcon data-icon="inline-end" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Live Scope Telemetry & London Office Card */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4">
          <Card className="border-primary/20">
            <CardHeader className="border-b pb-5">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="cyber" className="font-mono font-semibold">
                  <TerminalIcon />
                  LIVE TELEMETRY
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  {tagLabels.length} tags
                </span>
              </div>
              <CardTitle className="pt-1 text-xl">Scope Snapshot</CardTitle>
              <CardDescription>
                Live summary of your selected track and components.
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-4 text-sm">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border bg-muted/35 p-3">
                  <p className="font-mono text-[10px] text-muted-foreground uppercase">
                    Track
                  </p>
                  <p className="mt-1 font-semibold text-foreground">
                    {trackLabel}
                  </p>
                </div>
                <div className="rounded-lg border bg-muted/35 p-3">
                  <p className="font-mono text-[10px] text-muted-foreground uppercase">
                    Scale
                  </p>
                  <p className="mt-1 font-semibold text-foreground">
                    {scaleLabel}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] text-muted-foreground uppercase">
                  Selected Scope Components
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tagLabels.length === 0 ? (
                    <span className="text-xs text-muted-foreground">
                      None selected yet
                    </span>
                  ) : (
                    tagLabels.map((label) => (
                      <Badge key={label} variant="secondary" className="text-xs">
                        {label}
                      </Badge>
                    ))
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/15 bg-obsidian text-obsidian-foreground">
            <CardHeader className="border-b border-white/12 pb-5">
              <CardTitle className="text-lg text-white">
                {activeName}
              </CardTitle>
              <CardDescription className="text-obsidian-foreground/75">
                London Registered IT Consultancy &amp; Hardware Supplier
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 text-xs text-obsidian-foreground/85">
              <p className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-cyber" />
                <span>{activeAddress}</span>
              </p>
              {activeEmail && (
                <a
                  href={`mailto:${activeEmail}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-cyber"
                >
                  <MailIcon className="size-4 shrink-0 text-cyber" />
                  <span>{activeEmail}</span>
                </a>
              )}
              {activePhone && (
                <a
                  href={`tel:${activePhone}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-cyber"
                >
                  <PhoneIcon className="size-4 shrink-0 text-cyber" />
                  <span>{activePhone}</span>
                </a>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-3 font-mono">
                <span className="inline-flex items-center gap-1.5">
                  <Building2Icon className="size-3.5 text-cyber" />
                  Co. {activeCompanyNo}
                </span>
                <span>4 Verified SICs</span>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </section>
  )
}
