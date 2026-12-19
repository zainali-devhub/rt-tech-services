import Link from "next/link"
import { ArrowLeftIcon, ArrowRightIcon, TerminalIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <main className="section-pad flex flex-1 items-center justify-center bg-background">
      <div className="site-container flex max-w-2xl flex-col items-center gap-6 text-center">
        <div className="flex size-14 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-primary">
          <TerminalIcon className="size-7" />
        </div>
        <Badge variant="cyber" className="font-mono font-semibold">
          404 · ENDPOINT NOT FOUND
        </Badge>
        <h1 className="type-h1 text-foreground">
          This Page Could Not Be Located.
        </h1>
        <p className="type-lead text-muted-foreground">
          The requested route may have moved or does not exist. Return to our
          homepage or configure a consultation scope directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button
            variant="outline"
            size="lg"
            render={<Link href="/" />}
            nativeButton={false}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            Back to Home
          </Button>
          <Button
            variant="default"
            size="lg"
            render={<Link href="/consultation" />}
            nativeButton={false}
          >
            Book Consultation
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </main>
  )
}
