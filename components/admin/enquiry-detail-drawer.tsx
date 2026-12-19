"use client"

import * as React from "react"
import {
  CheckCircle2Icon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  PhoneIcon,
  Trash2Icon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { CmsEnquiryRecord, EnquiryStatus } from "@/lib/cms/types"

interface EnquiryDetailDrawerProps {
  enquiry: CmsEnquiryRecord | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onStatusChanged: (id: string, status: EnquiryStatus) => Promise<void>
  onDeleted: (id: string) => Promise<void>
}

export function EnquiryDetailDrawer({
  enquiry,
  open,
  onOpenChange,
  onStatusChanged,
  onDeleted,
}: EnquiryDetailDrawerProps) {
  const [copied, setCopied] = React.useState(false)
  const [busy, setBusy] = React.useState(false)

  if (!enquiry) return null

  async function handleCopy() {
    if (!enquiry) return
    try {
      await navigator.clipboard.writeText(enquiry.summaryText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  async function handleSetStatus(status: EnquiryStatus) {
    if (!enquiry) return
    setBusy(true)
    try {
      await onStatusChanged(enquiry.id, status)
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete() {
    if (!enquiry) return
    setBusy(true)
    try {
      await onDeleted(enquiry.id)
      onOpenChange(false)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-[95vw] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl"
      >
        <SheetHeader className="border-b px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 pr-6">
            <Badge variant="outline" className="font-mono text-[11px]">
              {enquiry.referenceCode}
            </Badge>
            <Badge
              variant={enquiry.status === "new" ? "default" : "secondary"}
              className="uppercase"
            >
              {enquiry.status}
            </Badge>
            <Badge
              variant={enquiry.emailSent ? "secondary" : "outline"}
              className="font-mono text-[10px]"
            >
              {enquiry.emailSent ? "SMTP Email Sent" : "Stored in DB Inbox"}
            </Badge>
          </div>
          <SheetTitle className="pt-1">
            {enquiry.companyName || enquiry.customerName}
          </SheetTitle>
          <SheetDescription>
            Submitted {new Date(enquiry.createdAt).toLocaleString("en-GB")} via{" "}
            {enquiry.source}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
          <div className="grid gap-3 rounded-xl border bg-muted/30 p-4 text-sm sm:grid-cols-2">
            <div>
              <span className="font-mono text-[10px] text-muted-foreground uppercase">
                Contact Name
              </span>
              <p className="font-semibold text-foreground">
                {enquiry.customerName}
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] text-muted-foreground uppercase">
                Company
              </span>
              <p className="font-semibold text-foreground">
                {enquiry.companyName || "Not provided"}
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] text-muted-foreground uppercase">
                Business Email
              </span>
              <a
                href={`mailto:${enquiry.email}`}
                className="flex items-center gap-1.5 font-medium text-primary hover:underline"
              >
                <MailIcon className="size-3.5" />
                {enquiry.email}
              </a>
            </div>
            <div>
              <span className="font-mono text-[10px] text-muted-foreground uppercase">
                Phone
              </span>
              <p className="flex items-center gap-1.5 text-foreground">
                <PhoneIcon className="size-3.5 text-muted-foreground" />
                {enquiry.phone || "Not provided"}
              </p>
            </div>
          </div>

          {enquiry.emailSent ? (
            <Alert>
              <CheckCircle2Icon className="text-primary" />
              <AlertTitle>Notification Sent via SMTP</AlertTitle>
              <AlertDescription className="text-xs">
                Delivered to{" "}
                <strong className="font-mono">{enquiry.emailRecipient}</strong>
              </AlertDescription>
            </Alert>
          ) : (
            <Alert>
              <AlertTitle>SMTP Forwarding Note</AlertTitle>
              <AlertDescription className="text-xs">
                {enquiry.emailError ||
                  "Enquiry stored safely in the database inbox. Set Notification Email in Settings + Custom SMTP (or server SMTP) to auto-email future submissions."}
              </AlertDescription>
            </Alert>
          )}

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-muted-foreground uppercase">
                Full Enquiry Brief
              </span>
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={handleCopy}
              >
                {copied ? (
                  <>
                    <CheckIcon className="size-3" />
                    Copied
                  </>
                ) : (
                  <>
                    <CopyIcon className="size-3" />
                    Copy Brief
                  </>
                )}
              </Button>
            </div>
            <pre className="rounded-xl border bg-muted/40 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
              {enquiry.summaryText}
            </pre>
          </div>
        </div>

        <SheetFooter className="flex-row flex-wrap items-center justify-between gap-2 border-t px-6 py-4">
          <div className="flex flex-wrap gap-2">
            {enquiry.status !== "reviewed" && (
              <Button
                type="button"
                size="sm"
                disabled={busy}
                onClick={() => handleSetStatus("reviewed")}
              >
                Mark Reviewed
              </Button>
            )}
            {enquiry.status !== "archived" && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={busy}
                onClick={() => handleSetStatus("archived")}
              >
                Archive
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              render={
                <a
                  href={`mailto:${enquiry.email}?subject=${encodeURIComponent(`Re: ${enquiry.referenceCode} — ${enquiry.subject || enquiry.companyName}`)}`}
                />
              }
              nativeButton={false}
            >
              <MailIcon className="size-3.5" />
              Reply by Email
            </Button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive"
            disabled={busy}
            onClick={handleDelete}
          >
            <Trash2Icon className="size-3.5" />
            Delete
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
