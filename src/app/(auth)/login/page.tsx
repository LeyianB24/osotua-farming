import { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { LoginClient } from "@/components/shared/AuthForms";

export const metadata: Metadata = {
  title: "Member Sign In",
  description: "Access your customer orders, member subscriptions, and partner producer portal.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const session = await auth();
  if (session?.user?.id) {
    const role = (session.user as { role?: string }).role;
    const isAdmin = role === "ADMIN";
    const { callbackUrl } = await searchParams;
    const isSafeCallback =
      !!callbackUrl && callbackUrl.startsWith("/") && !callbackUrl.startsWith("//");
    const allowedCallback =
      isSafeCallback && (!callbackUrl.startsWith("/admin") || isAdmin);

    redirect(allowedCallback ? callbackUrl : isAdmin ? "/admin" : "/dashboard");
  }

  return <LoginClient />;
}
