import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";
import { hasFounderSession } from "@/lib/founder-auth";
import FounderDashboardShell from "@/components/founder/FounderDashboardShell";
import "../founder-dashboard.css";

export default async function FounderDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const request = new NextRequest("http://founder.local", {
    headers: { cookie: cookieStore.toString() },
  });

  if (!hasFounderSession(request)) {
    redirect("/founder/login");
  }

  return <FounderDashboardShell>{children}</FounderDashboardShell>;
}
