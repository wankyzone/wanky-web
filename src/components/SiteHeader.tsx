"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { WankyMark } from "@/components/WankyMark";
import ThemeToggle from "@/components/ThemeToggle";

const navigation = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/#products" },
  { label: "Engagements", href: "/engagements" },
  { label: "Insights", href: "/blog" },
];

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          onClick={closeMobileMenu}
          aria-label="Wanky Technologies home"
          className="flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
        >
          <WankyMark size={36} />
          <span className="leading-none">
            <span className="block text-sm font-bold tracking-tight text-zinc-950">
              Wanky
            </span>
            <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Technologies
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-sm py-2 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
          <Link
            href="/contact"
            className="rounded-full bg-[var(--wanky-near-black)] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
          >
            Start a project
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Link
            href="/contact"
            className="rounded-full bg-[var(--wanky-near-black)] px-4 py-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
          >
            Get started
          </Link>
          <button
            type="button"
            aria-controls="mobile-site-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" size={18} />
            ) : (
              <Menu aria-hidden="true" size={18} />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-site-navigation"
        aria-label="Mobile navigation"
        hidden={!mobileMenuOpen}
        className="border-t border-zinc-200 bg-white px-4 py-3 sm:px-6 lg:hidden"
      >
        <ul className="mx-auto max-w-7xl divide-y divide-zinc-100">
          {navigation.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={closeMobileMenu}
                className="block rounded-sm py-3.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
