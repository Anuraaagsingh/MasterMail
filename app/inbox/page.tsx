// Added to force dynamic server rendering to allow cookies/server auth
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import { getCurrentUser } from "@/lib/auth"
import { redirect } from "next/navigation"
import { InboxLayout } from "@/components/inbox/inbox-layout"

export default async function InboxPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  return <InboxLayout user={user} />
}
