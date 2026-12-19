import type { Metadata } from "next"

import { CmsAdminShell } from "@/components/admin/cms-admin-shell"
import { getAdminSession } from "@/lib/cms/auth"
import { getAdminCmsSnapshot, listCmsEnquiries } from "@/lib/cms/db"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "CMS Studio",
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  const [session, snapshot] = await Promise.all([
    getAdminSession(),
    getAdminCmsSnapshot(),
  ])
  const enquiries = session ? await listCmsEnquiries() : []

  return (
    <CmsAdminShell
      initialAuthenticated={Boolean(session)}
      initialEmail={session?.username ?? null}
      initialSnapshot={snapshot}
      initialEnquiries={enquiries}
    />
  )
}
