# Next.js integration

The App Router should reference the favicon and logo assets stored in `public/brand/wanky`.

Suggested metadata configuration:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  themeColor: "#121212",
};
```

Use `/brand/wanky/logos/logo-wordmark-on-light.svg` on light surfaces and `/brand/wanky/logos/logo-wordmark-on-dark.svg` on dark surfaces. Use the standalone `logo-mark.svg` for icon-only contexts.

Copy the raster icon files from the original ZIP to the Next.js public root when they are added. Inspect browser-tab, mobile and device-home-screen rendering before production release.
