import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Cloud,
  Code2,
  Layers3,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Software Engineering & Technology Services",
  description:
    "Wanky Technologies provides custom software engineering, digital platforms, cloud and infrastructure, and identity and security services.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    number: "01",
    title: "Software Engineering",
    summary: "Custom software shaped around a real business problem.",
    deliver: [
      "Application design and development",
      "Systems and third-party integrations",
      "Technical architecture and implementation",
      "Validation, release support and ongoing improvement",
    ],
    problems: "Manual workflows, disconnected systems, bespoke operational needs and software that must become a reliable business capability.",
    scope: "Discovery, scoped implementation, integration work and engineering support.",
    expectation: "Clear technical decisions, documented scope and a practical delivery plan.",
    interest: "software-services",
    icon: Code2,
  },
  {
    number: "02",
    title: "Digital Platforms",
    summary: "Websites and business applications built for clear use.",
    deliver: [
      "Marketing and company websites",
      "Web applications and dashboards",
      "Customer-facing business platforms",
      "Responsive interfaces and operational workflows",
    ],
    problems: "A weak digital presence, fragmented customer journeys, unsupported internal processes and platforms that cannot grow cleanly.",
    scope: "Product discovery, experience design, application development and launch readiness.",
    expectation: "A cohesive product experience with clear ownership of scope and trade-offs.",
    interest: "software-services",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Cloud & Infrastructure",
    summary: "Practical cloud and deployment guidance within our delivery capability.",
    deliver: [
      "Architecture and deployment planning",
      "Cloud migration assessment",
      "Environment and application infrastructure",
      "Operational documentation and support",
    ],
    problems: "Unclear hosting choices, fragile deployments, migration risk and infrastructure that is difficult to operate.",
    scope: "Architecture review, migration planning, implementation of an agreed environment and operational handover.",
    expectation: "A review of the actual system constraints, explicit assumptions and a testable implementation plan.",
    interest: "wanky-cloud",
    icon: Cloud,
  },
  {
    number: "04",
    title: "Identity & Security",
    summary: "Authentication and access management engineering with a practical security scope.",
    deliver: [
      "Identity and authentication integration",
      "Role and access-control design",
      "Security-oriented architecture review",
      "Sensitive workflow and configuration hardening",
    ],
    problems: "Inconsistent accounts, excessive permissions, weak workflow controls and uncertainty around system access.",
    scope: "Identity assessment, controlled implementation, access-policy review and verification.",
    expectation: "Clear threat boundaries, least-privilege decisions and evidence of critical flows.",
    interest: "wanky-protect",
    icon: ShieldCheck,
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-white text-zinc-950">
      <section className="border-b border-zinc-100 bg-gradient-to-br from-white via-[#fbfffd] to-[#f7eff5]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">Services</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-7xl">
            Engineering for problems that need to work in the real world.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-600">
            Wanky Technologies helps teams design, build and improve software products and technology foundations.
            Every engagement starts with the problem, available evidence and a clear scope.
          </p>
          <Link
            href="/contact?goal=Discuss%20a%20project%20or%20service"
            className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
          >
            Discuss a project <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="grid gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="grid gap-8 rounded-[2rem] border border-zinc-200 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:p-12">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl bg-zinc-50 p-3 text-zinc-800"><Icon size={24} /></div>
                    <span className="font-mono text-xs text-zinc-400">{service.number}</span>
                  </div>
                  <h2 className="mt-8 text-3xl font-semibold tracking-tight">{service.title}</h2>
                  <p className="mt-3 text-base font-medium text-zinc-700">{service.summary}</p>
                  <p className="mt-5 text-sm leading-7 text-zinc-600">{service.problems}</p>
                  <Link
                    href={`/contact?product=${service.interest}&goal=Discuss%20a%20project%20or%20service`}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold"
                  >
                    Discuss {service.title} <ArrowRight size={15} />
                  </Link>
                </div>
                <div className="grid gap-6 border-t border-zinc-200 pt-8 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500">What we deliver</p>
                    <ul className="mt-4 space-y-3">
                      {service.deliver.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-6 text-zinc-700">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--wanky-pink)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500">Typical scope</p>
                      <p className="mt-3 text-sm leading-7 text-zinc-600">{service.scope}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500">What to expect</p>
                      <p className="mt-3 text-sm leading-7 text-zinc-600">{service.expectation}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
