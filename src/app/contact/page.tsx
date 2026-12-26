import type { Metadata } from "next";
import InterestOnboarding from "@/components/InterestOnboarding";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Wanky Technologies about software engineering, digital platforms, cloud infrastructure, identity and security, or product inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <InterestOnboarding />
    </main>
  );
}
