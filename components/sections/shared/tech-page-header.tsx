import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

interface SpecRow {
  label: string
  value: string
}

interface TechPageHeaderProps {
  breadcrumbLabel: string
  eyebrow: string
  title: string
  description: string
  specs?: SpecRow[]
}

export function TechPageHeader({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
}: TechPageHeaderProps) {
  return (
    <section className="border-b bg-background text-foreground">
      <div className="site-container py-14 md:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 font-mono text-xs text-muted-foreground"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRightIcon className="size-3.5" />
            <span className="text-foreground">{breadcrumbLabel}</span>
          </nav>

          <Badge
            variant="secondary"
            className="border-primary/20 bg-primary/10 px-3.5 font-mono text-xs font-semibold text-primary"
          >
            {eyebrow}
          </Badge>

          <h1 className="type-h1 text-balance text-foreground">{title}</h1>

          <p className="type-lead max-w-2xl text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
