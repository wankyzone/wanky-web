import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://wankysoftware.com"),
  title: {
    default: "Wanky Technologies — Software Engineering & Digital Platforms",
    template: "%s — Wanky Technologies",
  },
  description:
    "Wanky Technologies is a Nigerian software engineering company delivering custom software, digital platforms, cloud infrastructure and identity solutions.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Wanky Technologies — Born in Uyo. Building for the world.",
    description:
      "Custom software, digital platforms, cloud infrastructure and identity solutions from a Nigerian technology company building for global markets.",
    url: "/",
    siteName: "Wanky Technologies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wanky Technologies — Born in Uyo. Building for the world.",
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
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=location.pathname||'/';if(p.indexOf('/founder')===0){document.documentElement.removeAttribute('data-theme');return}var s=localStorage.getItem('wanky-theme');var t=s==='light'||s==='dark'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}})();`,
          }}
        />
      </head>
      <body
        className={`${inter.className} antialiased selection:bg-[var(--wanky-pink)] selection:text-[var(--wanky-near-black)]`}
      >
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
