import Link from "next/link"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { engagementModels, type EngagementModel } from "@/data/rt-phase2-data"

interface EngagementMatrixProps {
  data?: Record<string, unknown>
}

export function EngagementMatrix({ data }: EngagementMatrixProps) {
  const eyebrow = String(data?.eyebrow || "Commercial Engagement Models")
  const headline = String(
    data?.headline || "Flexible Advisory & Delivery Structures for UK Teams."
  )
  const description = String(
    data?.description ||
      "Engage us for a focused diagnostic audit, a fixed-scope integration project, or ongoing IT support paired with hardware supply."
  )
  const models: EngagementModel[] =
    Array.isArray(data?.models) && data.models.length > 0
      ? (data.models as EngagementModel[])
      : engagementModels

  return (
    <section className="section-pad border-t bg-muted/25">
      <div className="site-container flex flex-col gap-10">
        <div className="flex max-w-3xl flex-col gap-3">
          <p className="type-eyebrow text-cyber">{eyebrow}</p>
          <h2 className="type-h2 text-foreground">{headline}</h2>
          <p className="type-body text-muted-foreground">{description}</p>
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          {models.map((model) => (
            <Card
              key={model.id}
              className={
                model.featured
                  ? "justify-between border-primary shadow-lg ring-1 ring-primary/30"
                  : "justify-between"
              }
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2 pb-1">
                  <Badge variant={model.featured ? "cyber" : "secondary"}>
                    {model.badge}
                  </Badge>
                </div>
                <CardTitle className="pt-1 text-xl">{model.title}</CardTitle>
                <CardDescription className="type-body">
                  {model.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-4">
                <div className="rounded-xl border bg-muted/40 p-3.5 text-xs">
                  <span className="font-semibold text-foreground">
                    Best suited:{" "}
                  </span>
                  <span className="text-muted-foreground">{model.bestFor}</span>
                </div>

                <ul className="flex flex-col gap-2.5 text-sm text-foreground/90">
                  {(model.structure ?? []).map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-cyber" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  variant={model.featured ? "default" : "outline"}
                  size="lg"
                  className="w-full"
                  render={<Link href="/consultation?track=consultancy" />}
                  nativeButton={false}
                >
                  Discuss This Model
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
