import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Get Started — Wanky Technologies",
  description:
    "Tell Wanky which products, services, partnerships, investment, or career opportunities interest you through one guided onboarding flow.",
};

export default async function GetStartedPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) value.forEach((item) => query.append(key, item));
    else if (value) query.set(key, value);
  }
  permanentRedirect(`/contact${query.size ? `?${query.toString()}` : ""}`);
}
