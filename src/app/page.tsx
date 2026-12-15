import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Cloud,
  Code2,
  GraduationCap,
  type LucideIcon,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import StartupStoriesCarousel from "@/components/StartupStoriesCarousel";
import WankySpectrumNetwork from "@/components/WankySpectrumNetwork";

type Product = {
  name: string;
  category: string;
  description: string;
  status: string;
  href: string;
  icon: LucideIcon;
  accent: string;
  applicationHref?: string;
  applicationLabel?: string;
};

const products: Product[] = [
  {
    name: "ERS",
    category: "Logistics marketplace",
    description:
      "An evolving errand marketplace connecting people who need tasks completed with runners who can carry them out.",
    status: "In development",
    href: "/platform",
    icon: ArrowDownRight,
    accent: "bg-[var(--wanky-pink)]",
    applicationHref: "https://ers.wankysoftware.com",
    applicationLabel: "Open ERS",
  },
  {
    name: "Wanky Classroom",
    category: "Digital learning",
    description:
      "An early-stage concept for bringing subjects, lessons, assignments and assessments into one organized environment.",
    status: "Early-stage concept",
    href: "/classroom",
    icon: GraduationCap,
    accent: "bg-[var(--wanky-sky-blue)]",
  },
  {
    name: "Wanky Cloud",
    category: "Managed infrastructure",
    description:
      "A developing direction for practical application infrastructure, shaped by the needs of Wanky products.",
    status: "Under development",
    href: "/systems",
    icon: Cloud,
    accent: "bg-[var(--wanky-mint)]",
    applicationHref: "https://wankycloud.wankysoftware.com",
    applicationLabel: "View Wanky Cloud",
  },
  {
    name: "Wanky AI",
    category: "AI engineering",
    description:
      "A developing division exploring intelligent software, automation and a longer-term direction in physical AI.",
    status: "Developing direction",
    href: "/ai",
    icon: Sparkles,
    accent: "bg-[var(--wanky-purple)]",
  },
  {
    name: "Wanky Protect",
    category: "Security and protection",
    description:
      "A planned shared protection layer for identity, access control and the wider Wanky ecosystem.",
    status: "Planned",
    href: "/contact",
    icon: ShieldCheck,
    accent: "bg-[var(--wanky-coral)]",
  },
];

const solutions = [
  {
    number: "01",
    title: "Software engineering",
    description:
      "Thoughtful engineering for defined problems—from early product decisions through implementation and validation.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Digital products",
    description:
      "Connected platforms shaped around real people, clear workflows and the needs of the teams using them.",
    icon: Blocks,
  },
  {
    number: "03",
    title: "Infrastructure",
    description:
      "Practical foundations for deploying and operating software, with Wanky Cloud still under development.",
    icon: Cloud,
  },
  {
    number: "04",
    title: "Emerging technology",
    description:
      "Measured exploration of AI and automation, grounded in useful applications rather than untested promises.",
    icon: Sparkles,
  },
];

export default function Home() {
  return (
    <div className="bg-white text-[var(--wanky-near-black)]">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-[#fbfffd] to-[#f2fbf6] text-[var(--wanky-near-black)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-48 h-[38rem] w-[38rem] rounded-full bg-[var(--wanky-mint)]/20 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 sm:gap-12 sm:py-20 lg:min-h-[680px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:py-20 xl:gap-14">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--wanky-mint)]/70 bg-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--wanky-coral)]" />
              Wanky Technologies
            </p>
            <h1 className="mt-8 max-w-3xl text-[clamp(3.25rem,6.8vw,6.35rem)] font-semibold leading-[0.95] tracking-[-0.06em]">
              Building the technology
              <span className="mt-2 block text-zinc-500">behind tomorrow.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
              We build software products, digital platforms and technology
              infrastructure to help businesses and people move forward.
              Practical work, built with care for problems that matter and
              platforms that can scale.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/get-started"
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--wanky-near-black)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
              >
                Start a conversation
                <ArrowRight
                  aria-hidden="true"
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/platform"
                className="inline-flex min-h-12 items-center rounded-full border border-zinc-300 bg-white/60 px-6 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-500 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
              >
                Explore our products
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-zinc-200 pt-5 text-xs text-zinc-500 sm:gap-x-7">
              <span>Software products</span>
              <span aria-hidden="true" className="text-[var(--wanky-purple)]">/</span>
              <span>Digital platforms</span>
              <span aria-hidden="true" className="text-[var(--wanky-coral)]">/</span>
              <span>Infrastructure</span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[600px] lg:max-w-none">
            <WankySpectrumNetwork />
          </div>
        </div>
      </section>

      <section
        id="company"
        className="scroll-mt-24 border-b border-zinc-100"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              A technology company
            </p>
            <h2 className="mt-5 max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Start with the problem. Build for what comes next.
            </h2>
          </div>
          <div className="max-w-3xl">
            <p className="text-lg leading-8 text-zinc-700">
              Wanky Technologies is building a portfolio of software products,
              operational systems and infrastructure. We start by understanding
              the people, workflows and constraints behind a problem, then shape
              technology around what will make a practical difference.
            </p>
            <div className="mt-8 grid gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold">Build with intention</p>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Keep the scope clear, use sound foundations and make quality
                  visible in the experience.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold">Be honest about readiness</p>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Distinguish working capabilities from concepts and work still
                  in progress.
                </p>
              </div>
            </div>
            <Link
              href="/principles"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition-colors hover:text-zinc-500"
            >
              Read our engineering principles
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="products"
        className="scroll-mt-24 bg-[#f7f7f6] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Products &amp; ecosystem
              </p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
                Different challenges. A shared commitment to useful technology.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-zinc-600">
              Our products are at different stages. We describe each one as it
              is today—not as a promise of availability.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => {
              const Icon = product.icon;

              return (
                <article
                  key={product.name}
                  className="group flex min-h-[285px] flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-400 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className={`rounded-xl p-3 ${product.accent}`}>
                      <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                    </div>
                    <span className="rounded-full bg-zinc-100 px-3 py-1.5 text-[10px] font-medium text-zinc-600">
                      {product.status}
                    </span>
                  </div>
                  <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    {product.category}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    {product.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-zinc-600">
                    {product.description}
                  </p>
                  <Link
                    href={product.href}
                    className="mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
                  >
                    {product.name === "Wanky Protect" ? "Discuss the direction" : "Explore the direction"}
                    <ArrowRight
                      aria-hidden="true"
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                  {product.applicationHref && product.applicationLabel && (
                    <a
                      href={product.applicationHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${product.applicationLabel} (opens in a new tab)`}
                      className="mt-2 inline-flex min-h-9 w-fit items-center gap-2 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800"
                    >
                      {product.applicationLabel}
                      <ArrowUpRight aria-hidden="true" size={14} />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="solutions"
        className="scroll-mt-24 mx-auto max-w-7xl px-6 py-20 sm:py-28"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            How we build
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
            Technology shaped around the work it needs to do.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600">
            We bring together engineering, product thinking and operational
            context. The right solution depends on the problem—not a preset
            stack or a claim that one approach fits everything.
          </p>
        </div>

        <div className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => {
            const Icon = solution.icon;

            return (
              <article
                key={solution.number}
                className="border-t border-zinc-200 py-6 sm:py-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-zinc-400">
                    {solution.number}
                  </span>
                  <Icon
                    aria-hidden="true"
                    className="text-zinc-700"
                    size={20}
                    strokeWidth={1.6}
                  />
                </div>
                <h3 className="mt-7 text-lg font-semibold">{solution.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {solution.description}
                </p>
              </article>
            );
          })}
        </div>
        <Link
          href="/get-started"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--wanky-near-black)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
        >
          Explore a project with us
          <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </section>

      <StartupStoriesCarousel />

      <section className="bg-[var(--wanky-near-black)] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wanky-mint)]">
              The long view
            </p>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Meaningful technology, built to earn its place.
            </h2>
          </div>
          <div className="max-w-2xl lg:justify-self-end">
            <p className="text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
              Our ambition is to create dependable products and systems that
              respond to real needs and can grow with them.               We are building with intention, learning through the work, and
              keeping our focus on technology that can create value across
              markets.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[var(--wanky-pink)]"
            >
              Get to know Wanky
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-[#f7f7f6] px-7 py-10 sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[var(--wanky-purple)]/25 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Start with a conversation
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Have a problem worth solving?
            </h2>
            <p className="mt-4 text-sm leading-6 text-zinc-600 sm:text-base">
              Tell us what you are building, improving or trying to understand.
            </p>
          </div>
          <Link
            href="/get-started"
            className="relative mt-8 inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full bg-[var(--wanky-near-black)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800 lg:mt-0"
          >
            Get started
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
