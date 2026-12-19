import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import { testCmsSmtpSend } from "@/lib/cms/db"

export async function POST(request: Request) {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await request.json().catch(() => ({}))) as {
      toEmail?: string
    }
    const result = await testCmsSmtpSend(body.toEmail)
    if (!result.sent) {
      return NextResponse.json(
        { ...result, error: result.error || "SMTP test failed." },
        { status: 400 }
      )
    }
    return NextResponse.json({ ok: true, ...result })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "SMTP test failed." },
      { status: 500 }
    )
  }
}
