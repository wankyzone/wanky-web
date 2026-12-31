import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
  variable: "--font-wanky-ui",
  weight: "400 700",
});

const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/IBMPlexMono-Regular.woff2", weight: "400" },
    { path: "./fonts/IBMPlexMono-Medium.woff2", weight: "500" },
  ],
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
  preload: false,
  variable: "--font-wanky-data",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wankysoftware.com"),
  title: {
    default: "Wanky Technologies — Software Engineering & Digital Platforms",
    template: "%s — Wanky Technologies",
  },
  description:
    "Wanky Technologies provides software engineering, digital platforms, cloud infrastructure and identity and security services for businesses.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Wanky Technologies — We build technology that moves businesses forward.",
    description:
      "Custom software, digital platforms, cloud infrastructure and identity solutions from a Nigerian technology company building for global markets.",
    url: "/",
    siteName: "Wanky Technologies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wanky Technologies — We build technology that moves businesses forward.",
    description:
      "Custom software, digital platforms, cloud infrastructure and identity solutions.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body
        className="font-sans antialiased selection:bg-[var(--wanky-pink)] selection:text-[var(--wanky-near-black)]"
      >
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
