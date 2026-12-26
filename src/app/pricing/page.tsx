import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Engagements",
  description:
    "Explore how to discuss product development, operational systems, and infrastructure projects with Wanky Technologies.",
  robots: { index: false, follow: true },
};

export default function PricingPage() {
  permanentRedirect("/engagements");
}
