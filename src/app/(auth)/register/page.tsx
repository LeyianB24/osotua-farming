import { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { RegisterClient } from "@/components/shared/AuthForms";

export const metadata: Metadata = {
  title: "Create Member Account",
  description: "Register for an Osotua Farming account to manage orders, schedule consultations, and access exclusive livestock releases.",
  robots: { index: false, follow: false },
};

export default async function RegisterPage() {
  const session = await auth();
  if (session?.user?.id) {
    const role = (session.user as { role?: string }).role;
    redirect(role === "ADMIN" ? "/admin" : "/dashboard");
  }

  return <RegisterClient />;
}
