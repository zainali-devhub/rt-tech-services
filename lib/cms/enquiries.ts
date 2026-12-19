import nodemailer from "nodemailer"

import type { CmsSiteSettings, CmsSmtpConfig } from "@/lib/cms/types"

export function isEnvSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  )
}

export function isCustomSmtpConfigured(smtp?: CmsSmtpConfig | null): boolean {
  return Boolean(
    smtp?.enabled &&
      smtp.host?.trim() &&
      smtp.user?.trim() &&
      (smtp.pass?.trim() || smtp.hasPassword)
  )
}

export function resolveEnquiryRecipient(settings: CmsSiteSettings): string {
  return (
    settings.contact.enquiryRecipientEmail?.trim() ||
    settings.contact.email?.trim() ||
    process.env.CMS_FALLBACK_ENQUIRY_EMAIL?.trim() ||
    ""
  )
}

export interface SendEnquiryEmailInput {
  settings: CmsSiteSettings
  referenceCode: string
  customerName: string
  companyName: string
  customerEmail: string
  customerPhone: string
  subject: string
  summaryText: string
  overrideRecipient?: string
}

export interface SendEnquiryEmailResult {
  sent: boolean
  recipient: string
  transportMode: "cms-custom-smtp" | "env-smtp" | "none"
  error: string
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function resolveTransportConfig(settings: CmsSiteSettings): {
  mode: "cms-custom-smtp" | "env-smtp" | "none"
  host: string
  port: number
  secure: boolean
  user: string
  pass: string
  fromEmail: string
  fromName: string
} {
  const custom = settings.contact.customSmtp
  if (
    custom?.enabled &&
    custom.host?.trim() &&
    custom.user?.trim() &&
    custom.pass?.trim()
  ) {
    const port = Number(custom.port) || 587
    return {
      mode: "cms-custom-smtp",
      host: custom.host.trim(),
      port,
      secure: custom.secure ?? port === 465,
      user: custom.user.trim(),
      pass: custom.pass.trim(),
      fromEmail: custom.fromEmail?.trim() || custom.user.trim(),
      fromName: custom.fromName?.trim() || settings.name,
    }
  }

  if (isEnvSmtpConfigured()) {
    const port = Number(process.env.SMTP_PORT) || 587
    const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase()
    const secure =
      secureEnv === "true" ? true : secureEnv === "false" ? false : port === 465
    const user = process.env.SMTP_USER!.trim()
    return {
      mode: "env-smtp",
      host: process.env.SMTP_HOST!.trim(),
      port,
      secure,
      user,
      pass: process.env.SMTP_PASS!.trim(),
      fromEmail: process.env.SMTP_FROM_EMAIL?.trim() || user,
      fromName: process.env.SMTP_FROM_NAME?.trim() || settings.name,
    }
  }

  return {
    mode: "none",
    host: "",
    port: 587,
    secure: false,
    user: "",
    pass: "",
    fromEmail: "",
    fromName: "",
  }
}

export async function sendEnquiryViaSmtp(
  input: SendEnquiryEmailInput
): Promise<SendEnquiryEmailResult> {
  const recipient =
    input.overrideRecipient?.trim() || resolveEnquiryRecipient(input.settings)

  if (!recipient) {
    return {
      sent: false,
      recipient: "",
      transportMode: "none",
      error:
        "No recipient email configured in CMS Settings yet (saved securely in CMS Enquiries inbox).",
    }
  }

  const smtp = resolveTransportConfig(input.settings)
  if (smtp.mode === "none") {
    return {
      sent: false,
      recipient,
      transportMode: "none",
      error:
        "Neither CMS Custom SMTP nor Shared .env SMTP (SMTP_HOST/USER/PASS) is configured yet (saved in CMS inbox).",
    }
  }

  const ccEmail = input.settings.contact.enquiryCcEmail?.trim()
  const cc =
    !input.overrideRecipient &&
    ccEmail &&
    ccEmail.toLowerCase() !== recipient.toLowerCase()
      ? ccEmail
      : undefined

  const emailSubject = `[${input.settings.shortName}] ${input.referenceCode} — ${input.subject || input.companyName || input.customerName}`

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; color: #1a1a1a; line-height: 1.55; max-width: 640px;">
      <h2 style="margin: 0 0 8px;">New Website Consultation Enquiry (${escapeHtml(input.referenceCode)})</h2>
      <p style="margin: 0 0 16px; color: #555;">Submitted via <strong>${escapeHtml(input.settings.name)}</strong></p>
      <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #666; width: 150px;">Company:</td><td style="padding: 6px 0;"><strong>${escapeHtml(input.companyName || "Not provided")}</strong></td></tr>
        <tr><td style="padding: 6px 0; color: #666;">Contact Name:</td><td style="padding: 6px 0;">${escapeHtml(input.customerName)}</td></tr>
        <tr><td style="padding: 6px 0; color: #666;">Customer Email:</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(input.customerEmail)}">${escapeHtml(input.customerEmail)}</a></td></tr>
        ${input.customerPhone ? `<tr><td style="padding: 6px 0; color: #666;">Phone:</td><td style="padding: 6px 0;">${escapeHtml(input.customerPhone)}</td></tr>` : ""}
      </table>
      <div style="background: #f5f5f5; border: 1px solid #e2e2e2; border-radius: 8px; padding: 14px; font-family: monospace; font-size: 13px; white-space: pre-wrap;">${escapeHtml(input.summaryText)}</div>
    </div>
  `.trim()

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
    })

    await transporter.sendMail({
      from: {
        name: smtp.fromName,
        address: smtp.fromEmail,
      },
      to: recipient,
      ...(cc ? { cc } : {}),
      replyTo: {
        name: input.customerName,
        address: input.customerEmail,
      },
      subject: emailSubject,
      text: input.summaryText,
      html: htmlContent,
    })

    return {
      sent: true,
      recipient,
      transportMode: smtp.mode,
      error: "",
    }
  } catch (err) {
    return {
      sent: false,
      recipient,
      transportMode: smtp.mode,
      error: err instanceof Error ? err.message : "SMTP send error.",
    }
  }
}
