import Link from "next/link";
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import { MessageCircle } from "lucide-react";
import { WankyMark } from "@/components/WankyMark";
import NewsletterSignup from "@/components/NewsletterSignup";

const socials = [
  { label: "X", href: "https://x.com/Wanky328178", icon: FaTwitter },
  {
    label: "Threads",
    href: "https://threads.com/@founder.wanky",
    icon: MessageCircle,
  },
  {
    label: "Facebook",
    href: "https://facebook.com/isaacessoh.dev",
    icon: FaFacebook,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/founder.wanky",
    icon: FaInstagram,
  },
  { label: "GitHub", href: "https://github.com/wankyzone", icon: FaGithub },
];

const footerSections = [
  {
    title: "Products",
    links: [
      { label: "ERS", href: "/platform" },
      { label: "Wanky Classroom", href: "/classroom" },
      { label: "Wanky Cloud", href: "/systems" },
      { label: "Wanky AI", href: "/ai" },
      { label: "Wanky Protect", href: "/contact?product=wanky-protect" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Software Engineering", href: "/services" },
      { label: "Digital Platforms", href: "/services" },
      { label: "Cloud & Infrastructure", href: "/services" },
      { label: "Identity & Security", href: "/services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Engagements", href: "/engagements" },
      { label: "GitHub", href: "https://github.com/wankyzone" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our principles", href: "/principles" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-[#f7f7f6]">
      <NewsletterSignup />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 sm:py-16 lg:grid-cols-[1.4fr_2fr] lg:gap-16">
        <div>
          <Link
            href="/"
            aria-label="Wanky Technologies home"
            className="inline-flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
          >
            <WankyMark size={42} />
            <span>
              <span className="block text-sm font-bold tracking-tight text-zinc-950">
                Wanky Technologies
              </span>
              <span className="mt-1 block text-[10px] text-zinc-500">
                Software, products &amp; infrastructure
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-600">
            Building technology with intention, for a more connected future.
          </p>
          <div className="mt-6 flex items-center gap-4">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Wanky on ${label}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800"
              >
                <Icon aria-hidden="true" size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {footerSections.map((section) => (
            <nav key={section.title} aria-label={`${section.title} footer`}>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                {section.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs leading-5 text-zinc-700 transition-colors hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 text-[11px] text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Wanky Technologies. All rights reserved.</p>
          <Link
            href="/contact"
            className="w-fit transition-colors hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800"
          >
            Contact the team
          </Link>
        </div>
      </div>
    </footer>
  );
}
