import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import PortalShell from "@/components/dashboard/PortalShell"

export const dynamic = "force-dynamic"

export default async function AdminPortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/admin")
  }

  const user = session.user as {
    name?: string | null
    email?: string | null
    role?: string | null
    image?: string | null
  }

  if (user.role !== "ADMIN") {
    redirect("/dashboard")
  }

  return (
    <PortalShell portal="admin" user={user}>
      {children}
    </PortalShell>
  )
}
